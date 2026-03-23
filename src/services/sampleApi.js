import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
 const sampleApi = createApi({
    reducerPath: "sampleApi",
    baseQuery: fetchBaseQuery({baseUrl: import.meta.env.VITE_API_BASE_URL}),
    endpoints: (builder) => ({
        getProductsList: builder.query({
            query: () => "/products",
        }),
    }),
 })

 export const {useGetProductsListQuery} = sampleApi;
 export default sampleApi;