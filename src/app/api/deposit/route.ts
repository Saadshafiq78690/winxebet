/* eslint-disable @typescript-eslint/no-explicit-any */
import { findCurrentUser } from "@/data/user";
import { INTERNAL_SERVER_ERROR } from "@/error";
import { db } from "@/lib/db";
import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { createPayment, generateInvoiceNumber } from "@/lib/api/durantoPayApi";
import { createNotification } from "@/action/notifications";

// export const POST = async (req: NextRequest) => {
//   try {
//     const user: any = await findCurrentUser();
//     if (!user) {
//       return Response.json({ error: "Refresh the page" }, { status: 500 });
//     }

//     const { amount, bonus, bonusFor, senderNumber, walletId } =
//       (await req.json()) as MakeDepositRequestInput;

//     const wallet = await db.depositWallet.findUnique({
//       where: { id: walletId },
//     });

//     if (!wallet) {
//       return Response.json(
//         { error: "Unsuppoted wallet selected" },
//         { status: 400 }
//       );
//     }

//     if (+amount < +wallet.minDeposit) {
//       return Response.json(
//         { error: `Minimum Deposit amount : ${wallet.minDeposit} BDT` },
//         { status: 400 }
//       );
//     }

//     if (+amount > +wallet.maximumDeposit) {
//       return Response.json(
//         { error: `Maximum Deposit amount : ${wallet.minDeposit} BDT` },
//         { status: 400 }
//       );
//     }

//     if (bonus && bonusFor && bonusFor === "signinBonus") {
//       if (!user.wallet?.signinBonus) {
//         return Response.json(
//           {
//             error: `You are not Eligible for this Bonus : ${wallet.minDeposit} BDT`,
//           },
//           { status: 400 }
//         );
//       }
//     }

//     if (bonus && bonusFor && bonusFor === "referralBonus") {
//       if (!user.wallet?.referralBonus) {
//         return Response.json(
//           {
//             error: `You are not Eligible for this Bonus : ${wallet.minDeposit} BDT`,
//           },
//           { status: 400 }
//         );
//       }
//     }

//     const trackingNumber = await trackingNumberGenerate();

//     const currentTime = new Date();
//     const expire = new Date(currentTime.getTime() + 5.5 * 60 * 1000);

//     await db.deposit.create({
//       data: {
//         amount: Decimal(amount),
//         bonus: Decimal(amount),
//         bonusFor,
//         senderNumber,
//         user: {
//           connect: {
//             id: user.id,
//           },
//         },
//         wallet: {
//           connect: {
//             id: walletId,
//           },
//         },
//         trackingNumber,
//         expire,
//       },
//     });

//     const paymentWalletInfo = JSON.parse(
//       wallet.paymentWalletId!.toString()
//     ) as PaymentWallet;

//     const paymentCallback = `${process.env.PAYCALLBACK_URL}/${
//       paymentWalletInfo.walletName == "Bkash"
//         ? "bkash"
//         : paymentWalletInfo.walletName == "Nagad"
//         ? "nagad"
//         : ""
//     }?trackingNumber=${trackingNumber}`;

//     return Response.json(
//       { success: true, payload: { trackingNumber, paymentCallback } },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.log({ error });
//     return Response.json({ error: INTERNAL_SERVER_ERROR }, { status: 500 });
//   }
// };

// export const POST = async (req: NextRequest) => {
//   try {
//     const user: any = await findCurrentUser();

//     if (!user) {
//       return Response.json({ error: "Refresh the page" }, { status: 500 });
//     }

//     const { amount, bonus, bonusFor, senderNumber, walletId, walletNumber } =
//       (await req.json()) as MakeDepositRequestInput;
//     const wallet = await db.depositWallet.findUnique({
//       where: { id: walletId },
//     });

//     if (!wallet) {
//       return Response.json(
//         { error: "Unsuppoted wallet selected" },
//         { status: 400 }
//       );
//     }

//     const paymentWallet = await db.paymentWallet.findUnique({
//       where: { id: wallet.paymentWalletId },
//     });

//     if (!paymentWallet) {
//       return Response.json(
//         { error: "Unsuppoted wallet selected" },
//         { status: 400 }
//       );
//     }

//     if (+amount < +wallet.minDeposit) {
//       return Response.json(
//         { error: `Minimum Deposit amount : ${wallet.minDeposit} BDT` },
//         { status: 400 }
//       );
//     }

//     if (+amount > +wallet.maximumDeposit) {
//       return Response.json(
//         { error: `Maximum Deposit amount : ${wallet.minDeposit} BDT` },
//         { status: 400 }
//       );
//     }

//     if (bonus && bonusFor && bonusFor === "signinBonus") {
//       if (!user.wallet?.signinBonus) {
//         return Response.json(
//           {
//             error: `You are not Eligible for this Bonus : ${wallet.minDeposit} BDT`,
//           },
//           { status: 400 }
//         );
//       }
//     }

//     if (bonus && bonusFor && bonusFor === "referralBonus") {
//       if (!user.wallet?.referralBonus) {
//         return Response.json(
//           {
//             error: `You are not Eligible for this Bonus : ${wallet.minDeposit} BDT`,
//           },
//           { status: 400 }
//         );
//       }
//     }

//     const trackingNumber = await trackingNumberGenerate();

//     const currentTime = new Date();
//     const expire = new Date(currentTime.getTime() + 5.5 * 60 * 1000);

//     await db.deposit.create({
//       data: {
//         amount: Decimal(amount),
//         bonus: Decimal(amount),
//         bonusFor,
//         senderNumber,
//         walletNumber,
//         user: {
//           connect: {
//             id: user.id,
//           },
//         },
//         wallet: {
//           connect: {
//             id: walletId,
//           },
//         },
//         trackingNumber,
//         expire,
//       },
//     });

//     const paymentCallback = `${
//       process.env.PAYCALLBACK_URL
//     }/${paymentWallet.walletName.toLowerCase()}?trackingNumber=${trackingNumber}`;

//     return Response.json(
//       { success: true, payload: { trackingNumber, paymentCallback } },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.log("Create deposti ", error);
//     return Response.json({ error: INTERNAL_SERVER_ERROR }, { status: 500 });
//   }
// };

export const POST = async (req: NextRequest) => {
  try {
    const { account_number, amount, ps } = await req.json();
    console.log({ ps });
    const user: any = await findCurrentUser();
    if (!user)
      return Response.json(
        { message: "Authentication failed" },
        { status: 401 }
      );

    const return_url = "https://www.mbuzz88.com";
    const invoice_no = generateInvoiceNumber();

    // Create payment request using the DurantoPay API helper
    const paymentResponse = await createPayment({
      invoice_no,
      paymentType: ps,
      amount: amount.toString(),
    });

    console.log({ paymentResponse });
    
    if (!paymentResponse.success) {
      return Response.json(
        { success: false, message: "Deposit Failed: " + paymentResponse.message },
        { status: 500 }
      );
    }

    // Save deposit information to database
    await db.durantoPayDeposit.create({
      data: {
        invoice_no: invoice_no,
        dp_transaction_id: paymentResponse.data.dp_transaction_id || "",
        amount: new Prisma.Decimal(amount),
        paymentType: ps,
        status: "PENDING",
        user: {
          connect: {
            id: user.id,
          },
        },
      },
    });

    // Create a notification for the user
    await createNotification({
      title: "Deposit Initiated",
      description: `Your deposit of ${amount} BDT has been initiated. Please complete the payment.`,
      userId: user.id,
      icon: "MONEY",
    });

    return Response.json(
      {
        success: true,
        payload: {
          dp_transaction_id: paymentResponse.data.dp_transaction_id,
          payment_url: paymentResponse.data.payment_url,
          transaction_status: paymentResponse.data.transaction_status,
          invoice_no
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.log({ error });
    return Response.json({ message: INTERNAL_SERVER_ERROR }, { status: 500 });
  }
};
