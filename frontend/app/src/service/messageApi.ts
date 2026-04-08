import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Message } from '../types/types';
import type { ApiResponse } from '../types/types';


export const messageApi = createApi({
  reducerPath: 'messageApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:8080/' }),

  tagTypes: ['Messages'],

  endpoints: (builder) => ({

    getAllMessages: builder.query<Message[], void>({
      query: () => 'getAllMessages',
      transformResponse: (response: ApiResponse) => response.data,

      providesTags: ['Messages'],
    }),


    createMessage: builder.mutation<void, Partial<Message>>({
      query: (newMessage) => ({
        url: 'addMessage',
        method: 'POST',
        body: newMessage,
      }),

      invalidatesTags: ['Messages'],
    }),

    deleteMessage: builder.mutation<void, string>({
      query: (id) => ({
        url: `deleteMessage/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Messages'],
    }),

    updateMessage: builder.mutation<void, { id: string; message: string }>({
      query: ({ id, message }) => ({
        url: `updateMessage/${id}`,
        method: 'PUT',
        body: { message },
      }),
      invalidatesTags: ['Messages'],
    })
  }),
});

export const { useGetAllMessagesQuery, useCreateMessageMutation, useDeleteMessageMutation, useUpdateMessageMutation } = messageApi