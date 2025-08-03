import { db } from "@/lib/db";
import { queryTransaction } from "@/lib/api/durantoPayApi";
import { NextRequest } from "next/server";
import { findCurrentUser } from "@/data/user";

export const GET = async (req: NextRequest) => {
  try {
    const user: any = await findCurrentUser();
    if (!user) {
      return Response.json(
        { success: false, message: "Authentication failed" },
        { status: 401 }
      );
    }

    // Get query parameters
    const url = new URL(req.url);
    const type = url.searchParams.get("type") as "payin" | "payout";
    const dpTrxId = url.searchParams.get("dp_transaction_id");
    const invoiceNo = url.searchParams.get("invoice_no");

    // Validate required parameters
    if (!type || (!dpTrxId && !invoiceNo)) {
      return Response.json(
        { 
          success: false, 
          message: "Missing required parameters. Please provide type and either dp_transaction_id or invoice_no." 
        },
        { status: 400 }
      );
    }

    // If invoice_no is provided but not dp_transaction_id, look up the transaction
    if (invoiceNo && !dpTrxId) {
      let transaction;
      
      if (type === "payin") {
        transaction = await db.aPayDeposit.findFirst({
          where: {
            trxId: invoiceNo,
            userId: user.id,
          },
        });
      } else {
        transaction = await db.aPayWithdraw.findFirst({
          where: {
            trxId: invoiceNo,
            userId: user.id,
          },
        });
      }

      if (!transaction) {
        return Response.json(
          { success: false, message: "Transaction not found" },
          { status: 404 }
        );
      }

      // Use the orderId as the dp_transaction_id
      const transactionId = transaction.orderId;
      
      // Query the transaction status from Durantopay
      const response = await queryTransaction(type, transactionId);
      
      return Response.json(
        { 
          success: true, 
          data: {
            dp_transaction_id: transactionId,
            invoice_no: invoiceNo,
            transaction_status: response.data.transaction_status,
          }
        },
        { status: 200 }
      );
    }
    
    // If dp_transaction_id is provided, query directly
    if (dpTrxId) {
      // Query the transaction status from Durantopay
      const response = await queryTransaction(type, dpTrxId);
      
      return Response.json(
        { 
          success: true, 
          data: {
            dp_transaction_id: dpTrxId,
            transaction_status: response.data.transaction_status,
          }
        },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error("Durantopay query error:", error);
    return Response.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
};