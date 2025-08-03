import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface TransactionParams {
  page?: number;
  limit?: number;
  type?: string;
}

export const gamexaApiSlice = createApi({
  reducerPath: 'gamexaApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/gamexa',
  }),
  tagTypes: ['Balance', 'Transactions'],
  endpoints: (builder) => ({
    // Get player balance from GameXA
    getGameXABalance: builder.query<any, void>({
      query: () => '/balance',
      providesTags: ['Balance'],
    }),

    // Get player transaction history from GameXA
    getGameXATransactions: builder.query<any, TransactionParams>({
      query: ({ page = 1, limit = 10, type = 'all' } = {}) => 
        `/transactions?page=${page}&limit=${limit}&type=${type}`,
      providesTags: ['Transactions'],
    }),
  }),
});

export const {
  useGetGameXABalanceQuery,
  useGetGameXATransactionsQuery,
} = gamexaApiSlice; 