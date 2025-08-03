import { NextRequest } from "next/server";
import { createPayment, createPayout, queryTransaction, getAvailablePaymentSystems, getAppBalance, generateInvoiceNumber } from "@/lib/api/durantoPayApi";

/**
 * This is a test endpoint to verify the Durantopay integration.
 * It tests various API functions and returns the results.
 * 
 * NOTE: This endpoint should be removed or secured in production.
 */
export const GET = async (req: NextRequest) => {
  try {
    const url = new URL(req.url);
    const action = url.searchParams.get("action") || "all";
    const results: Record<string, any> = {};

    // Test invoice number generation
    results.invoiceNumber = generateInvoiceNumber();

    // Test available payment systems
    if (action === "all" || action === "payment-systems") {
      try {
        const paymentSystems = await getAvailablePaymentSystems();
        results.paymentSystems = paymentSystems;
      } catch (error) {
        results.paymentSystemsError = error instanceof Error ? error.message : "Unknown error";
      }
    }

    // Test app balance
    if (action === "all" || action === "balance") {
      try {
        const balance = await getAppBalance();
        results.balance = balance;
      } catch (error) {
        results.balanceError = error instanceof Error ? error.message : "Unknown error";
      }
    }

    // Test payment creation
    if (action === "all" || action === "payment") {
      try {
        const paymentResponse = await createPayment({
          invoice_no: results.invoiceNumber,
          paymentType: "bkash",
          amount: "100",
        });
        results.payment = paymentResponse;

        // If payment creation was successful, test transaction query
        if (paymentResponse.success && action === "all") {
          try {
            const queryResponse = await queryTransaction(
              "payin",
              paymentResponse.data.dp_transaction_id
            );
            results.query = queryResponse;
          } catch (error) {
            results.queryError = error instanceof Error ? error.message : "Unknown error";
          }
        }
      } catch (error) {
        results.paymentError = error instanceof Error ? error.message : "Unknown error";
      }
    }

    // Test payout creation (withdraw)
    if (action === "all" || action === "payout") {
      try {
        const payoutResponse = await createPayout({
          invoice_no: results.invoiceNumber + "_payout",
          pay_type: "bkash",
          wallet_number: "01712345678",
          amount: "100",
        });
        results.payout = payoutResponse;
      } catch (error) {
        results.payoutError = error instanceof Error ? error.message : "Unknown error";
      }
    }

    return Response.json(
      { 
        success: true, 
        message: "Durantopay integration test completed",
        results
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Durantopay test error:", error);
    return Response.json(
      { 
        success: false, 
        message: "Durantopay integration test failed",
        error: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
};