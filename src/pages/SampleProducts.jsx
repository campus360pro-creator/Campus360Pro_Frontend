import React from "react";
import { useGetProductsListQuery } from "../services/sampleApi";
export function SampleProducts() {
  const {
    data: productsList,
    isLoading,
    error,
    isFetching,
  } = useGetProductsListQuery();
  console.log(productsList);

  return (
    <div>
      <h2>Products</h2>

      {productsList?.products?.map((product) => (
        <div key={product.id}>
          <h4>{product.title}</h4>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}
