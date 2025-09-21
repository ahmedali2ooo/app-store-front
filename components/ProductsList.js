import React from "react";
import ProductsCard from "./ProductsCard";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const ProductsList = ({ title, products }) => {
  return (
    <section className="container mt-24">
      <div className="flex flex-row items-center gap-5">
        <h2 className="font-bebas-neue text-3xl text-light-100">{title}</h2>
        <hr className="w-80 h-1 my-4 bg-gray-100 border-0 rounded-sm md:my-10 dark:bg-gray-700" />
      </div>

      <div className="w-full max-w-screen-xl mx-auto px-4">
        <Carousel className="w-full">
          <CarouselContent className="">
            {products.map((product) => (
              <CarouselItem
                key={product._id}
                className=" sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <div className="p-2 flex justify-center">
                  <ProductsCard product={product} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default ProductsList;
