import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
    type ApiResult,
    type SearchQueryArgs,
} from '@/types/movieTypes';
import { apiUrl, token } from '@/constants/apiConst';

export const api = createApi({
    reducerPath: 'moviesApi',
    baseQuery: fetchBaseQuery({
        baseUrl: apiUrl,
        prepareHeaders: (headers) => {
            if (token) {
                headers.set('X-API-KEY', `${token}`);
            }
            return headers;
        },
    }),
    tagTypes: ['Movies'],
    endpoints: (build) => ({
        getMovies: build.query<ApiResult, SearchQueryArgs>({
            query: ({ searchTerm = '', pageNumber = 1, limit = 5 }) =>
                `/search?query=${searchTerm}&page=${pageNumber}&limit=${limit}`,
            keepUnusedDataFor: 60000,
        }),
        // getMovieDetails: build.query<ApiMovieDetails, string>({
        //   query: (id) => `/${id}`,
        //   keepUnusedDataFor: 30,
        // }),
    }),
});

export const { useGetMoviesQuery } = api;
