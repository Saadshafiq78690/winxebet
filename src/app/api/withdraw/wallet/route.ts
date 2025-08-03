import { INTERNAL_SERVER_ERROR } from "@/error";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const GET = async () => {
  try {
    // Hardcoded list of payment systems to ensure the endpoint works
    const paymentSystems = [
      {
        paymentSystem: "bkash",
        image: "/wallet/bkash.png",
        label: "bKash"
      },
      {
        paymentSystem: "nagad",
        image: "/wallet/nagad.png",
        label: "Nagad"
      },
      {
        paymentSystem: "rocket",
        image: "/wallet/rocket.png",
        label: "Rocket"
      },
      {
        paymentSystem: "upay",
        image: "/wallet/upay.png",
        label: "Upay"
      }
    ];

    return Response.json(
      { payload: { wallets: paymentSystems }, success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in withdraw wallets endpoint:", error);
    return Response.json({
      success: false,
      message: "Failed to get payment systems"
    }, { status: 500 });
  }
};

export const POST = async () => {
  try {
    // Hardcoded list of payment systems to ensure the endpoint works
    const paymentSystems = [
      {
        paymentSystem: "bkash",
        image: "/wallet/bkash.png",
        label: "bKash"
      },
      {
        paymentSystem: "nagad",
        image: "/wallet/nagad.png",
        label: "Nagad"
      },
      {
        paymentSystem: "rocket",
        image: "/wallet/rocket.png",
        label: "Rocket"
      },
      {
        paymentSystem: "upay",
        image: "/wallet/upay.png",
        label: "Upay"
      }
    ];

    return Response.json(
      { payload: { wallets: paymentSystems }, success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in withdraw wallets endpoint (POST):", error);
    return Response.json({
      success: false,
      message: "Failed to get payment systems"
    }, { status: 500 });
  }
};
