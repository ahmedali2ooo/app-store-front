"use client";
import React, { useState } from "react";
import { Card } from "./ui/card";
import Rating from "./Rating";
import { Button } from "./ui/button";
import ImageRender from "./ImageRender";
import Counter from "./Counter";
import { addCartAction } from "@/lib/actions/cartAction";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const ProductDetails = ({ product, session }) => {
  const [quantity, setQuantity] = useState(0);
  const router = useRouter();

  const addToCart = async () => {
    const result = await addCartAction(product._id, quantity);
    if (result.success) {
      toast({
        title: "Success",
        description: "You have successfully add this product to your cart",
      });
      router.push(`/cart/${session?.user?.id}`);
    } else {
      toast({
        title: `Error`,
        description: result.error ?? "An Error occurred",
        variant: "destructive",
      });
    }
  };

  return (
    <section className="flex flex-row mt-24 gap-10">
      <Card className="w-1/3 bg-sky-950 border-none">
        <div className="product-images">
          <div className="w-full flex justify-center rounded-xl">
            <ImageRender
              src={product?.productImages[0]?.filePath}
              width={800}
              height={600}
              style={"w-full mb-5 rounded-xl"}
            />
          </div>
          <div className="flex flex-wrap justify-center flex-row gap-5 ">
            {product.productImages.map((image) => (
              <div key={image}>
                <ImageRender
                  src={image.filePath}
                  width={150}
                  height={100}
                  style={"mb-5 rounded-xl"}
                />
              </div>
            ))}
          </div>
        </div>
      </Card>
      <Card className="w-2/3 bg-sky-950 border-none">
        <div className="flex flex-col p-10">
          <h2 className="text-3xl font-medium mb-5 text-white">
            {product.productName}
          </h2>
          <div className="flex flex-row gap-5">
            <Rating />
            <p className="text-l font-medium text-blue-600">650 reviews</p>
          </div>
          <div className="flex flex-row gap-2 pt-5">
            <p
              className={`text-lg font-extralight text-white ${
                product.discount ? "line-through" : ""
              }`}
            >
              {product.price} $
            </p>
            {product.discount > 0 && (
              <span className=" flex items-center text-lg bg-blue-200 mb-2 no-underline px-1">
                - {product.discount} %
              </span>
            )}
          </div>
          <h3 className="text-4xl font-medium text-white">
            {product.priceAfterDiscount} $
          </h3>
          <div className="flex flex-col mt-5">
            <p className="font-medium text-white">Available Color</p>
            <div className="flex flex-row gap-3 mt-3">
              {["red", "blue", "yellow", "pink"].map((e) => (
                <Button variant="outline" key={e}>
                  {e}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex flex-col mt-5">
            <p className="font-medium text-white">Available Size</p>
            <div className="flex flex-row gap-3 mt-3">
              {["red", "blue", "yellow", "pink"].map((e) => (
                <Button variant="outline" key={e}>
                  {e}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex flex-col mt-5">
            <p className="font-medium text-white">Description</p>
            <p className="text-base mt-3 text-white">{product.description}</p>
          </div>
          <div className="flex flex-col mt-5">
            <p className="font-medium mb-3 text-white">Quantity</p>
            <Counter
              quantity={quantity}
              limit={product.quantity}
              setQuantity={setQuantity}
            />
          </div>
          <div className="flex flex-row-revers gap-5 mt-20">
            <Button className="px-10">Buy it now</Button>
            <Button variant="outline" onClick={addToCart}>
              Add to cart
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default ProductDetails;
