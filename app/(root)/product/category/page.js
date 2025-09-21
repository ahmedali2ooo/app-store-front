"use client";
import ProductsCard from "@/components/ProductsCard";
import { fetchFilterProduct, fetchProducts } from "@/lib/actions/productAction";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const Page = () => {
  const params = useSearchParams();
  const categoryName = params.get("categoryName");

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchFilterProduct("category", categoryName);
      setProducts(data);
    };
    loadProducts();
  }, []);

  return (
    <div>
      <div className="flex flex-row items-center">
        <hr className="w-40 h-1 my-4 bg-gray-100 border-0 rounded-sm md:my-10 dark:bg-gray-700" />
        <h1 className="font-bebas-neue text-3xl text-light-800 ml-5">
          All Products related to<p className="text-red">{categoryName}</p>
        </h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
        {products.length > 0 ? (
          products.map((product) => <ProductsCard product={product} />)
        ) : (
          <div className="w-full">
            <p className=" text-3xl text-light-800 ml-5">
              OPS, IT SEEMS THERE IS NO PRODUCT BELONG TO THIS CATEGORY YET...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
