"use client";
import NavigationList from "@/components/NavigationList";
import ProductsCard from "@/components/ProductsCard";
import { fetchCategory } from "@/lib/actions/categoryAction";
import { fetchFilterProduct, fetchProducts } from "@/lib/actions/productAction";
import { useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";

const Page = () => {
  const params = useSearchParams();
  const categoryName = params.get("categoryName");

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      let data;
      const categories = await fetchCategory("", 50);
      if (categoryName) {
        data = await fetchFilterProduct("category", categoryName);
      } else {
        const res = await fetchProducts();
        data = res.data;
      }
      setProducts(data);
      setCategories(categories);
    };
    loadProducts();
  }, [categoryName]);

  return (
    <>
      <NavigationList categories={categories?.data} />

      <div>
        <div className="flex flex-row items-center">
          <hr className="w-40 h-1 my-4 bg-gray-100 border-0 rounded-sm md:my-10 dark:bg-gray-700" />
          <h1 className="font-bebas-neue text-3xl text-light-800 ml-5">
            All Products according to <p className="text-red">{categoryName}</p>
          </h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
          {products?.length > 0 ? (
            products.map((product) => (
              <ProductsCard key={product._id} product={product} />
            ))
          ) : (
            <div className="w-full">
              <p className=" text-3xl text-light-800 ml-5">
                OPS, IT SEEMS THERE IS NO PRODUCT BELONG TO THIS CATEGORY YET...
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Page;
