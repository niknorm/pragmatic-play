import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Game, GamesResponse } from "../model/type";

export const gamesApi = createApi({
  reducerPath: "gamesApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
  }),

  endpoints: (builder) => ({
    getGames: builder.query<Game[], void>({
      query: () => '/pragmatic/game/list?partner_name=belparyaj',

      transformResponse: (res: GamesResponse) => res.result,
    }),
  }),
});

export const {useGetGamesQuery} = gamesApi
