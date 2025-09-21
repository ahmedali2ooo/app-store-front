import ProductDetails from "@/components/ProductDetails";
import ProductsList from "@/components/ProductsList";
import { fetchOneProduct, fetchProducts } from "@/lib/actions/productAction";
import React from "react";
import { auth } from "@/auth";
import RatingReview from "@/components/RatingReview";

const ProductPage = async ({ params }) => {
  const id = (await params).id;
  const mainProduct = await fetchOneProduct(id);
  const products = await fetchProducts(1);
  const session = await auth();

  return (
    <>
      <ProductDetails product={mainProduct[0]} session={session} />
      <RatingReview productId={id} />

      <ProductsList title="Related Products" products={products.data} />
    </>
  );
};

export default ProductPage;
