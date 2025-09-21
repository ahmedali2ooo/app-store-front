import { fetchOrders } from "@/lib/actions/orderAction";
import { fetchProducts } from "@/lib/actions/productAction";
import { fetchUsers } from "@/lib/actions/usersAction";
import React from "react";

const CardList = async () => {
  const products = await fetchProducts(1);
  const users = await fetchUsers(1);
  const orders = await fetchOrders(1);

  return (
    <div className="flex w-full justify-between gap-10 mb-10">
      <div className="admin-cards">
        <h2 className="font-semibold text-lg text-gray-600 mb-5">
          Total Orders
        </h2>
        <span className="text-2xl font-bold">{orders.data.length}</span>
      </div>
      <div className="admin-cards">
        <h2 className="font-semibold text-lg text-gray-600 mb-5">
          Total Users
        </h2>
        <span className="text-2xl font-bold">{users.data.length}</span>
      </div>
      <div className="admin-cards">
        <h2 className="font-semibold text-lg text-gray-600 mb-5">
          Total Products
        </h2>
        <span className="text-2xl font-bold">{products.data.length}</span>
      </div>
    </div>
  );
};

export default CardList;
