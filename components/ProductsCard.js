"use client";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Rating from "./Rating";
import ImageRender from "./ImageRender";
import { addCartAction } from "@/lib/actions/cartAction";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const ProductsCard = ({ product }) => {
  const router = useRouter();
  const addToCart = async () => {
    const result = await addCartAction(product._id, 1);
    if (result.success) {
      toast({
        title: "Success",
        description: "You have successfully add this product to your cart",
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
    <li key={product._id}>
      <Card className="relative bg-sky-950 border-none">
        <Link href={`/product/${product._id}`}>
          <CardHeader className="relative">
            <ImageRender
              src={product.productImages[0]?.filePath}
              width={400}
              height={350}
              style={"rounded-xl"}
            />
          </CardHeader>
        </Link>
        <CardContent>
          <p className="font-medium text-white">{product.productName}</p>
          <Rating />
        </CardContent>
        <CardFooter className="justify-between">
          <div className="flex flex-col">
            <div className="flex flex-row gap-2">
              <p
                className={`text-sm font-extralight text-white ${
                  product.discount ? "line-through" : ""
                }`}
              >
                {product.price} $
              </p>
              {product.discount > 0 && (
                <span className=" flex items-center text-xs bg-blue-200 no-underline px-1">
                  - {product.discount} %
                </span>
              )}
            </div>

            <p className="text-2xl font-bold text-white">
              {product.discount ? product.priceAfterDiscount : product.price}$
            </p>
          </div>

          <Button className="cursor-pointer p-0" onClick={addToCart}>
            <Avatar className="w-full border-2 border-indigo-500 rounded-lg bg-blue-500 p-2 ">
              <AvatarImage
                src="/icons/basket.svg"
                className="text-white w-full"
              />
              <AvatarFallback>add</AvatarFallback>
            </Avatar>
          </Button>
        </CardFooter>
      </Card>
    </li>
  );
};

export default ProductsCard;
