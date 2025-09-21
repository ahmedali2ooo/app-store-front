import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { fetchProducts } from "@/lib/actions/productAction";
import { fetchOrders } from "@/lib/actions/orderAction";

const OrderProductList = async () => {
  const products = await fetchProducts(1);
  const orders = await fetchOrders(1);

  return (
    <div className="order-product-list-admin">
      <div className="w-full rounded-xl bg-white p-7">
        <div className="flex flex-row justify-between">
          <h2 className="text-xl font-bold text-black">Order Request</h2>
          <Link href="/admin/orders">
            <Button className="bg-light-300 text-blue-800">View All</Button>
          </Link>
        </div>
        <div className=" mt-5 relative">
          {products.data.slice(0, 4).map((product) => (
            <ProductCard key={product._id} type={"order"} data={product} />
          ))}

          <div className="pointer-events-none absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>
      <div className="w-full rounded-xl bg-white p-7">
        <div className="flex flex-row justify-between">
          <h2 className="text-xl font-bold text-black">Products</h2>
          <Link href="/admin/product">
            <Button className="bg-light-300 text-blue-800">View All</Button>
          </Link>
        </div>
        <div className=" mt-5 relative">
          {products.data.slice(0, 4).map((product) => (
            <ProductCard key={product._id} type={"product"} data={product} />
          ))}
          <div className="pointer-events-none absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>
    </div>
  );
};

export default OrderProductList;
