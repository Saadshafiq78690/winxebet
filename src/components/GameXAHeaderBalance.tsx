"use client";
import React from "react";
import { useGetGameXABalanceQuery } from "@/lib/features/gamexaApiSlice";
import { getCurrencySymbol } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import HeaderBalance from "./HeaderBalance";

const GameXAHeaderBalance = () => {
  const { data: gamexaBalance, isLoading, error } = useGetGameXABalanceQuery();

  // Show loading skeleton while fetching
  if (isLoading) {
    return (
      <div className="flex items-center h-full">
        <Skeleton className="w-20 h-8 bg-gray-700" />
      </div>
    );
  }

  // Show error or fallback
  if (error || !gamexaBalance) {
    return (
      <HeaderBalance
        balance={0}
        currency="IDR"
      />
    );
  }

  // Show GameXA balance
  return (
    <HeaderBalance
      balance={Number(gamexaBalance.balance || 0)}
      currency={gamexaBalance.currency || "IDR"}
    />
  );
};

export default GameXAHeaderBalance; 