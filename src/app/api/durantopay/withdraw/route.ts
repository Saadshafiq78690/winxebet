import { findCurrentUser } from "@/data/user";
import { INTERNAL_SERVER_ERROR } from "@/error";
import { db } from "@/lib/db";
import { createPayout, generateInvoiceNumber } from "@/lib/api/durantoPayApi";
import { NextRequest } from "next/server";
import { createNotification } from "@/action/notifications";
import bcrypt from "bcryptjs";

export const POST = async (req: NextRequest) => {
  try {
    const { amount, pay_type, wallet_number, password } = await req.json();
    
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
      pay_type,
      wallet_number,
      amount: amount.toString(),
    });

    if (!payoutResponse.success) {
      return Response.json(
        { success: false, message: "Withdraw Failed: " + payoutResponse.message },
        { status: 500 }
      );
    }

    // Since we can't use the DurantoPayWithdraw model yet, we'll store the transaction in a temporary way
    // We'll use the existing APayWithdraw model with a prefix to identify Durantopay transactions
    await db.aPayWithdraw.create({
      data: {
        orderId: payoutResponse.data.dp_transaction_id,
        trxId: invoice_no,
        ps: `durantopay_${pay_type}`, // Add prefix to identify Durantopay transactions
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
    console.error("Durantopay withdraw error:", error);
    return Response.json(
      { success: false, message: INTERNAL_SERVER_ERROR },
      { status: 500 }
    );
  }
};