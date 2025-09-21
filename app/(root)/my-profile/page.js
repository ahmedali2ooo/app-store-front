import { signOut } from "@/auth";
import ProductsList from "@/components/ProductsList";
import { Button } from "@/components/ui/button";
import UserInfoForm from "@/components/UserInfoForm";
import { fetchProducts } from "@/lib/actions/productAction";
import React from "react";

const Page = async () => {
  const products = await fetchProducts(1, "top-rated");

  return (
    <>
      <div className="flex flex-row gap-10">
        <form
          action={async () => {
            "use server";

            await signOut();
          }}
          className="mb-10"
        >
          <Button>Log out</Button>
        </form>
      </div>
      <UserInfoForm />
      <ProductsList
        title="Trend Products"
        products={products.data}
        containerClassName="mt-28"
      />
    </>
  );
};

export default Page;
