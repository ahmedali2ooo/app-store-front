import Image from "next/image";
import React from "react";
import Rating from "../Rating";
import Link from "next/link";
import ImageRender from "../ImageRender";

const ProductCard = ({ type, data }) => {
  return (
    <div className="flex flex-row gap-3 p-3 bg-light-300 rounded-xl relative mb-3">
      <ImageRender
        src={data?.productImages[0]?.filePath}
        width={90}
        height={130}
        style={"rounded-xl"}
      />
      <div className="flex flex-col ">
        <h2 className="text-xl font-medium text-black mb-2">
          {data?.productName}
        </h2>
        <p className="text-sm mb-1"> Category: {data?.category.name} </p>
        <Rating />
        {type === "order" && (
          <p className="text-sm my-2 font-medium">Order for: user Name</p>
        )}
      </div>
      <Link href={`/product/${data._id}`}>
        <Image
          className="absolute top-5 right-5"
          src="/icons/view.svg"
          alt="View"
          width={30}
          height={30}
        />
      </Link>
    </div>
  );
};

export default ProductCard;
