"use client";
import Pagination from "@/components/admin/Pagination";
import Search from "@/components/admin/Search";
import ImageRender from "@/components/ImageRender";
import { Button } from "@/components/ui/button";
import { fetchOrders } from "@/lib/actions/orderAction";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      const result = await fetchOrders(page);

      setOrders(result.data);
      setMeta(result.meta);
    };
    loadOrders();
  }, [page]);

  return (
    <section className="w-full rounded-xl bg-white p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold"> All Orders</h2>
      </div>
      <div className="mt-7 w-full overflow-hidden">
        <table className="w-full">
          <thead className="bg-light-300 rounded-xl w-full">
            <tr>
              <td>Product</td>
              <td>Order Owner</td>
              <td>Quantity</td>
              <td>Total Price</td>
              <td>Created At</td>
              <td>Action</td>
            </tr>
          </thead>
          {orders.length ? (
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>
                    <div className="flex flex-row items-center gap-3 rounded-50 ">
                      <ImageRender
                        src={order?.orderItem?.productImages[0] || ""}
                        width={40}
                        height={60}
                      />
                      <div className="flex flex-col max-md:hidden ">
                        <p className="font-semibold text-dark-200">
                          {order?.orderItem[0]?.productName}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td>{order.userId.name}</td>
                  <td>{order.totalAmount}</td>
                  <td>{order.totalprice}</td>
                  <td>{order.createdAt.toString().slice(0, 10)}</td>
                  <td className="flex items-center justify-center pt-7">
                    <div className="flex gap-5">
                      <Button className="bg-primary-admin">
                        Delete the order
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          ) : (
            <h2 className="text-lg w-full m-5 ">
              Sorry, There is no orders yet
            </h2>
          )}
        </table>
      </div>
      <Pagination page={page} setPage={setPage} meta={meta} />
      <div className="flex align-center justify-center">
        <h3 className="text-l font-bold">
          Page Number {meta.currentPage} of {meta.noOfPages}
        </h3>
      </div>
    </section>
  );
};

export default Page;
