"use client";
import ImageRender from "@/components/ImageRender";
import Rating from "@/components/Rating";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { deleteCart, fetchCartItems } from "@/lib/actions/cartAction";
import Link from "next/link";
import React, { use, useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";

const Page = ({ params }) => {
  const unwrappedParams = use(params);
  const userId = unwrappedParams.userId;
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      const items = await fetchCartItems(userId);
      setCartItems(items.data);
    };
    fetchItems();
  }, [userId]);

  const handleDelete = async (cartId) => {
    await deleteCart(cartId);
    const updatedItems = await fetchCartItems(userId);
    setCartItems(updatedItems.data);

    if (updatedItems) {
      toast({
        title: "Success",
        description: "You have successfully delete this product from your cart",
      });
    } else {
      toast({
        title: `Error`,
        description: result.error ?? "An Error occurred",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container w-[1300px] ">
      <div className="flex flex-row items-center">
        <hr className="w-40 h-1 my-4 bg-gray-100 border-0 rounded-sm md:my-10 dark:bg-gray-700" />
        <h1 className="font-bebas-neue text-3xl text-light-100 ml-5">
          Cart ( {cartItems?.length} Items )
        </h1>
      </div>

      {cartItems.map((cart) => (
        <Card
          key={cart._id}
          className="relative p-8 flex flex-row mt-4 bg-sky-950 border-none"
        >
          <Avatar
            onClick={() => handleDelete(cart._id)}
            className="absolute top-10 right-12 border-none bg-blue-500 rounded-[50] p-2 cursor-pointer "
          >
            <AvatarImage src="/icons/delete.svg" />
            <AvatarFallback>Delete</AvatarFallback>
          </Avatar>
          <div>
            <ImageRender
              src={cart.productId.productImages[0].filePath}
              width={350}
              height={250}
              style="rounded-xl h-full"
            />
          </div>
          <div className="flex flex-col pt-3 pl-10">
            <h2 className="text-3xl font-medium mb-5 text-white">
              {cart.productId.productName}
            </h2>
            <div className="flex flex-row gap-5">
              <Rating />
              <p className="text-l font-medium text-blue-600">650 reviews</p>
            </div>
            <h3 className="text-2xl font-medium mt-2 text-blue-600">
              {cart.productId.price} $
            </h3>
            <div className="flex flex-col mt-2">
              <p className="font-medium text-white">Description: </p>
              <p className="text-base mt-1 text-white">
                {cart.productId.description}
              </p>
            </div>
          </div>
          <Link href={{ pathname: "/order", query: { cartId: cart._id } }}>
            <Button className="absolute bottom-8 right-12 px-10">
              Buy it now
            </Button>
          </Link>
        </Card>
      ))}
    </div>
  );
};

export default Page;
