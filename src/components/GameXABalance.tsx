"use client";
import React from 'react';
import { useGetGameXABalanceQuery, useGetGameXATransactionsQuery } from '@/lib/features/gamexaApiSlice';
import { getCurrencySymbol } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export const GameXABalance = () => {
  const { data: balanceData, isLoading: balanceLoading, error: balanceError } = useGetGameXABalanceQuery();
  const { data: transactionsData, isLoading: transactionsLoading } = useGetGameXATransactionsQuery({ 
    page: 1, 
    limit: 5, 
    type: 'all' 
  });

  if (balanceLoading) {
    return (
      <div className="p-4 bg-gray-800 rounded-lg">
        <h3 className="text-white mb-2">GameXA Balance</h3>
        <Skeleton className="w-32 h-8 mb-2" />
        <Skeleton className="w-24 h-4" />
      </div>
    );
  }

  if (balanceError) {
    return (
      <div className="p-4 bg-red-900 rounded-lg">
        <h3 className="text-white mb-2">GameXA Balance</h3>
        <p className="text-red-300">Failed to load balance</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-800 rounded-lg">
      <h3 className="text-white mb-2">GameXA Balance</h3>
      {balanceData && (
        <div className="mb-4">
          <div className="text-2xl font-bold text-green-400">
            {getCurrencySymbol(balanceData.currency || 'IDR')}
            {parseFloat(balanceData.balance || '0').toFixed(2)}
          </div>
          <div className="text-sm text-gray-400">
            Player: {balanceData.username || balanceData.full_name}
          </div>
        </div>
      )}

      {transactionsLoading ? (
        <div>
          <h4 className="text-white mb-2">Recent Transactions</h4>
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="w-full h-12 mb-2" />
          ))}
        </div>
      ) : transactionsData?.transactions && transactionsData.transactions.length > 0 ? (
        <div>
          <h4 className="text-white mb-2">Recent Transactions</h4>
          <div className="space-y-2">
            {transactionsData.transactions.slice(0, 5).map((transaction: any, index: number) => (
              <div key={index} className="flex justify-between items-center p-2 bg-gray-700 rounded">
                <div>
                  <div className="text-sm text-white">
                    {transaction.transaction_type || 'Unknown'}
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(transaction.created_at).toLocaleDateString()}
                  </div>
                </div>
                <div className={`text-sm font-bold ${
                  transaction.transaction_type === 'deposit' || transaction.transaction_type === 'win' 
                    ? 'text-green-400' 
                    : 'text-red-400'
                }`}>
                  {transaction.transaction_type === 'deposit' || transaction.transaction_type === 'win' ? '+' : '-'}
                  {getCurrencySymbol(transaction.currency || 'IDR')}
                  {parseFloat(transaction.amount || '0').toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h4 className="text-white mb-2">Recent Transactions</h4>
          <p className="text-gray-400 text-sm">No recent transactions</p>
        </div>
      )}
    </div>
  );
};

export default GameXABalance; 