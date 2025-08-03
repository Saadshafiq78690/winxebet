/**
 * Durantopay API Service
 * 
 * Uses environment variables for configuration:
 * - DURANTOPAY_APP_KEY: The API key for Durantopay
 * - DURANTOPAY_APP_SECRET: The API secret for Durantopay
 * - DURANTOPAY_API_URL: The base URL for the Durantopay API
 */

import {
  AppBalanceResponse,
  AvailablePaymentSystemsResponse,
  CreatePaymentRequest,
  CreatePaymentResponse,
  CreatePayoutRequest,
  CreatePayoutResponse,
  DurantoPayResponse,
  TransactionQueryResponse,
} from "@/types/api/durantopay";

// API Constants from environment variables
const BASE_URL = process.env.DURANTOPAY_API_URL || "https://merchant.durantopay.com/api/v2";
const APP_KEY = process.env.DURANTOPAY_APP_KEY || "";
const APP_SECRET = process.env.DURANTOPAY_APP_SECRET || "";
const APP_ID = process.env.DURANTOPAY_APP_ID || ""; // This should be filled with the actual app ID

// Headers for API requests
const getHeaders = () => ({
  "App-Key": APP_KEY,
  "APP-Secret": APP_SECRET,
  "Accept": "application/json",
  "Content-Type": "application/json",
});

/**
 * Get available payment systems
 * @returns Promise<DurantoPayResponse<AvailablePaymentSystemsResponse>>
 */
export const getAvailablePaymentSystems = async (): Promise<DurantoPayResponse<AvailablePaymentSystemsResponse>> => {
  try {
    const response = await fetch(`${BASE_URL}/ps/transaction/method/available`, {
      method: "GET",
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error(`Error fetching payment systems: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching payment systems:", error);
    throw error;
  }
};

/**
 * Create a payment transaction (deposit)
 * @param data Payment request data
 * @returns Promise<DurantoPayResponse<CreatePaymentResponse>>
 */
export const createPayment = async (
  data: CreatePaymentRequest
): Promise<DurantoPayResponse<CreatePaymentResponse>> => {
  try {
    const response = await fetch(`${BASE_URL}/ps/transaction/create`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Error creating payment: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error creating payment:", error);
    throw error;
  }
};

/**
 * Create a payout transaction (withdraw)
 * @param data Payout request data
 * @returns Promise<DurantoPayResponse<CreatePayoutResponse>>
 */
export const createPayout = async (
  data: CreatePayoutRequest
): Promise<DurantoPayResponse<CreatePayoutResponse>> => {
  try {
    const response = await fetch(`${BASE_URL}/ps/payout`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Error creating payout: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error creating payout:", error);
    throw error;
  }
};

/**
 * Query transaction status
 * @param type Transaction type ('payin' or 'payout')
 * @param dpTrxId Durantopay transaction ID
 * @returns Promise<DurantoPayResponse<TransactionQueryResponse>>
 */
export const queryTransaction = async (
  type: "payin" | "payout",
  dpTrxId: string
): Promise<DurantoPayResponse<TransactionQueryResponse>> => {
  try {
    const response = await fetch(`${BASE_URL}/dp/app/query/${type}/${dpTrxId}`, {
      method: "GET",
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error(`Error querying transaction: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error querying transaction:", error);
    throw error;
  }
};

/**
 * Get app balance
 * @returns Promise<DurantoPayResponse<AppBalanceResponse>>
 */
export const getAppBalance = async (): Promise<DurantoPayResponse<AppBalanceResponse>> => {
  try {
    const response = await fetch(`${BASE_URL}/dp/app/balance/${APP_ID}`, {
      method: "GET",
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error(`Error fetching app balance: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching app balance:", error);
    throw error;
  }
};

/**
 * Generate a unique invoice number
 * @returns string
 */
export const generateInvoiceNumber = (): string => {
  const timestamp = Date.now().toString();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `INV_${timestamp}_${random}`;
};