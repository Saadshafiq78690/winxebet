import { db } from "@/lib/db";
import { NextRequest } from "next/server";
import { createNotification } from "@/action/notifications";
import { CallbackPayload } from "@/types/api/durantopay";

export const POST = async (req: NextRequest) => {
  try {
    // Parse the callback payload
    const payload: CallbackPayload = await req.json();
    
    // Validate the required fields
    if (!payload.dp_transaction_id || !payload.invoice_no) {
      return Response.json({ message: "Invalid payload" }, { status: 400 });
    }

    // Check if this is a deposit or withdrawal transaction
    // We're using the existing APayDeposit and APayWithdraw models with a prefix
    const deposit = await db.aPayDeposit.findFirst({
      where: {
        trxId: payload.invoice_no,
        orderId: payload.dp_transaction_id,
      },
      include: {
        user: true,
      },
    });

    const withdraw = await db.aPayWithdraw.findFirst({
      where: {
        trxId: payload.invoice_no,
        orderId: payload.dp_transaction_id,
      },
      include: {
        user: true,
      },
    });

    // Handle deposit transaction
    if (deposit && payload.status === "success") {
      // Update user's wallet balance
      await db.wallet.update({
        where: {
          userId: deposit.userId,
        },
        data: {
          balance: {
            increment: parseFloat(payload.amount),
          },
          turnOver: {
            increment: parseFloat(payload.amount),
          },
        },
      });

      // Create a notification for the user
      await createNotification({
        title: "Deposit Successful",
        description: `${payload.amount} BDT has been added to your account`,
        userId: deposit.userId,
        icon: "MONEY",
      });
    }

    // Handle withdraw transaction (optional, as balance is already deducted)
    if (withdraw && payload.status === "success") {
      // Create a notification for the user
      await createNotification({
        title: "Withdraw Successful",
        description: `${payload.amount} BDT withdraw has been processed successfully`,
        userId: withdraw.userId,
        icon: "MONEY",
      });
    }

    // Return a success response to acknowledge receipt of the callback
    return Response.json({ message: "Callback processed successfully" }, { status: 200 });
  } catch (error) {
    console.error("Durantopay callback error:", error);
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
};