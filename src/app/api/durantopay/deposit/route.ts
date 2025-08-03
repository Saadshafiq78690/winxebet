import { findCurrentUser } from "@/data/user";
import { INTERNAL_SERVER_ERROR } from "@/error";
import { db } from "@/lib/db";
import { createPayment, generateInvoiceNumber } from "@/lib/api/durantoPayApi";
import { NextRequest } from "next/server";
import { createNotification } from "@/action/notifications";

export const POST = async (req: NextRequest) => {
  try {
    const { amount, paymentType, account_number } = await req.json();
    
    const user: any = await findCurrentUser();
    if (!user) {
      return Response.json(
        { success: false, message: "Authentication failed" },
        { status: 401 }
      );
    }

    // Generate a unique invoice number
    const invoice_no = generateInvoiceNumber();

    // Create payment request
    const paymentResponse = await createPayment({
      invoice_no,
      paymentType,
      amount: amount.toString(),
    });

    if (!paymentResponse.success) {
      return Response.json(
        { success: false, message: "Deposit Failed: " + paymentResponse.message },
        { status: 500 }
      );
    }

    // Since we can't use the DurantoPayDeposit model yet, we'll store the transaction in a temporary way
    // We'll use the existing APayDeposit model with a prefix to identify Durantopay transactions
    await db.aPayDeposit.create({
      data: {
        orderId: paymentResponse.data.dp_transaction_id,
        trxId: invoice_no,
        ps: `durantopay_${paymentType}`, // Add prefix to identify Durantopay transactions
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
      icon: "MONEY", // Using an existing icon from the NotificationIcon enum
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
    console.error("Durantopay deposit error:", error);
    return Response.json(
      { success: false, message: INTERNAL_SERVER_ERROR },
      { status: 500 }
    );
  }
};