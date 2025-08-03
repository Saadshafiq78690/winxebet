"use client";
import React from 'react';
import { useFetchWalletQuery } from "@/lib/features/walletApiSlice";
import { useGetGameXABalanceQuery } from "@/lib/features/gamexaApiSlice";
import { getCurrencySymbol } from '@/lib/utils';

export const BalanceComparison = () => {
  const { data: localData, isLoading: localLoading } = useFetchWalletQuery();
  const { data: gamexaData, isLoading: gamexaLoading } = useGetGameXABalanceQuery();

  return (
    <div className="p-4 bg-gray-900 rounded-lg mb-4">
      <h3 className="text-white mb-4 text-lg font-bold">Balance Comparison (Debug)</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Local Database Balance */}
        <div className="p-3 bg-red-800 rounded">
          <h4 className="text-white font-semibold mb-2">Local Database</h4>
          {localLoading ? (
            <div className="text-gray-300">Loading...</div>
          ) : (
            <div>
              <div className="text-xl text-white">
                {getCurrencySymbol("BDT")}
                {Number(localData?.payload?.balance || 0).toFixed(2)}
              </div>
              <div className="text-sm text-gray-300">Currency: BDT</div>
            </div>
          )}
        </div>

        {/* GameXA Balance */}
        <div className="p-3 bg-green-800 rounded">
          <h4 className="text-white font-semibold mb-2">GameXA Live Balance</h4>
          {gamexaLoading ? (
            <div className="text-gray-300">Loading...</div>
          ) : gamexaData ? (
            <div>
              <div className="text-xl text-white">
                {getCurrencySymbol(gamexaData.currency || "IDR")}
                {Number(gamexaData.balance || 0).toFixed(2)}
              </div>
              <div className="text-sm text-gray-300">
                Currency: {gamexaData.currency || "IDR"}
              </div>
              <div className="text-xs text-gray-400">
                Player: {gamexaData.username || gamexaData.full_name}
              </div>
            </div>
          ) : (
            <div className="text-red-300">Failed to load GameXA balance</div>
          )}
        </div>
      </div>
      
      <div className="mt-4 p-2 bg-yellow-800 rounded">
        <p className="text-yellow-200 text-sm">
          <strong>Note:</strong> Green balance (GameXA) should show your actual game winnings. 
          Red balance (Local) is just stored in your app database and doesn't reflect real game activity.
        </p>
      </div>
    </div>
  );
};

export default BalanceComparison; 