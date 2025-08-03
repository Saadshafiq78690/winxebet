/* eslint-disable @typescript-eslint/no-explicit-any */
import { findCurrentUser } from "@/data/user";
import { INTERNAL_SERVER_ERROR } from "@/error";
import { db } from "@/lib/db";
import { createPayout, generateInvoiceNumber } from "@/lib/api/durantoPayApi";
import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { createNotification } from "@/action/notifications";

import { NextRequest } from "next/server";

// export const POST = async (req: NextRequest) => {
//   try {
//     const user: any = await findCurrentUser();
//     const { amount, password, cardId } =
//       (await req.json()) as MakeWithdrawInput;

//     if (!amount || !password || !cardId)
//       return Response.json({ error: "Invalid Input Type" }, { status: 400 });

//     const site = await db.siteSetting.findFirst({
//       where: {},
//       select: { maxWithdraw: true, minWithdraw: true },
//     });

//     const minWithdraw = Number(site?.minWithdraw) || 0;
//     const maxWithdraw = Number(site?.maxWithdraw) || 0;

//     if (amount < minWithdraw) {
//       return Response.json(
//         { error: `Minimum withdraw ${minWithdraw}` },
//         { status: 400 }
//       );
//     }

//     if (amount > maxWithdraw) {
//       return Response.json(
//         { error: `Maximum withdraw ${maxWithdraw}` },
//         { status: 400 }
//       );
//     }
//     const wallet = await db.wallet.findFirst({ where: { userId: user!.id } });
//     const availableBalance = +wallet!.balance - +wallet!.turnOver;

//     if (amount > +availableBalance) {
//       return Response.json({ error: "Insufficient balance" }, { status: 404 });
//     }

//     const cardContainer = await db.cardContainer.findFirst({
//       where: { userId: user!.id },
//     });

//     if (!cardContainer)
//       return Response.json({ error: "Please create a card first" });

//     const card = await db.card.findFirst({
//       where: { id: cardId },
//     });

//     if (!card) {
//       return Response.json({ error: "Try with another card" }, { status: 400 });
//     }

//     const passwordMatched = await bcrypt.compare(
//       password,
//       cardContainer.password
//     );

//     if (!passwordMatched)
//       return Response.json(
//         { error: "Incorrect transction password" },
//         { status: 400 }
//       );

//     const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
//     const totalWithdrawOfLast24h = await db.withdraw.count({
//       where: {
//         createdAt: {
//           gte: twentyFourHoursAgo,
//         },
//       },
//     });

//     if (totalWithdrawOfLast24h > 10) {
//       return Response.json(
//         { error: "You've reached your daily limit of withdraw" },
//         { status: 400 }
//       );
//     }

//     if (user!.isBanned) {
//       return Response.json({
//         error: "You can't make a withdraw at the moment",
//       });
//     }

//     await db.wallet.update({
//       where: { userId: user!.id },
//       data: { balance: { decrement: amount } },
//     });

//     const withdraw = await db.withdraw.create({
//       data: {
//         amount,
//         expire: new Date(Date.now() + 24 * 60 * 60 * 1000),
//         card: {
//           connect: {
//             id: cardId,
//           },
//         },
//         user: {
//           connect: {
//             id: user!.id,
//           },
//         },
//       },

//       include: { card: true },
//     });

//     return Response.json({ withdraw }, { status: 201 });
//   } catch (error) {
//     console.log("WITHDRAW POST ERROR = ", error);
//     return Response.json({ error: INTERNAL_SERVER_ERROR }, { status: 500 });
//   }
// };

export const POST = async (req: NextRequest) => {
  try {
    const { account_number, amount, ps, password } = await req.json();
    
    const user: any = await findCurrentUser();
    if (!user) {
      return Response.json(
        { success: false, message: "Authentication failed" },
        { status: 401 }
      );
    }

    if (!user.withdrawPassword) {
      return Response.json(
        { success: false, message: "Please set a withdraw password" },
        { status: 400 }
      );
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      user.withdrawPassword
    );

    if (!isPasswordMatch) {
      return Response.json(
        { success: false, message: "Invalid withdraw password" },
        { status: 401 }
      );
    }

    // Check if user has sufficient balance
    const wallet = await db.wallet.findUnique({
      where: { userId: user.id },
    });

    if (!wallet || parseFloat(wallet.balance.toString()) < parseFloat(amount)) {
      return Response.json(
        { success: false, message: "Insufficient balance" },
        { status: 400 }
      );
    }

    // Generate a unique invoice number
    const invoice_no = generateInvoiceNumber();

    // Create payout request
    const payoutResponse = await createPayout({
      invoice_no,
      pay_type: ps,
      wallet_number: account_number,
      amount: amount.toString(),
    });

    if (!payoutResponse.success) {
      return Response.json(
        { success: false, message: "Withdraw Failed: " + payoutResponse.message },
        { status: 500 }
      );
    }

    // Store the transaction in the database
    await db.durantoPayWithdraw.create({
      data: {
        invoice_no,
        dp_transaction_id: payoutResponse.data.dp_transaction_id || "",
        amount: new Prisma.Decimal(amount),
        pay_type: ps,
        wallet_number: account_number,
        status: "PENDING",
        user: {
          connect: {
            id: user.id,
          },
        },
      },
    });

    // Deduct the amount from the user's wallet
    await db.wallet.update({
      where: {
        userId: user.id,
      },
      data: {
        balance: {
          decrement: amount,
        },
      },
    });

    // Create a notification for the user
    await createNotification({
      title: "Withdraw Initiated",
      description: `Your withdraw of ${amount} BDT has been initiated.`,
      userId: user.id,
      icon: "MONEY",
    });

    return Response.json(
      {
        success: true,
        payload: {
          dp_transaction_id: payoutResponse.data.dp_transaction_id,
          status: payoutResponse.data.status,
          invoice_no
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Withdraw error:", error);
    return Response.json(
      { success: false, message: INTERNAL_SERVER_ERROR },
      { status: 500 }
    );
  }
};
