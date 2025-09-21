import { Card } from "@/components/ui/card";
import React from "react";
import CardList from "../../components/admin/CardList";
import OrderProductList from "@/components/admin/OrderProductList";

const Page = () => {
  return (
    <>
      <CardList />
      <OrderProductList />
    </>
  );
};

export default Page;
