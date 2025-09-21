"use client";
import { IKImage } from "imagekitio-next";
import React from "react";
import { Button } from "../ui/button";

const ProductTable = ({ products }) => {
  return (
    <div className="mt-7 w-full overflow-hidden">
      <table className="w-full">
        <thead className=" bg-light-300 rounded-xl w-full">
          <tr>
            <td>Name</td>
            <td>Date published</td>
            <td>quantity</td>
            <td>Price</td>
            <td>sold</td>
            <td>Status</td>
            <td>Action</td>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr>
              <td>
                <div className="flex flex-row items-center gap-3 rounded-50 ">
                  <IKImage
                    key={idx}
                    alt={product.productImages[0].filePath}
                    path={product.productImages[0].filePath}
                    width={50}
                    height={40}
                    className="rounded-lg shadow-md"
                  />
                  <div className="flex flex-col max-md:hidden ">
                    <p className="font-semibold text-dark-200">Product Name</p>
                  </div>
                </div>
              </td>
              <td>22.5.2024</td>
              <td>100</td>
              <td>50</td>
              <td>20</td>
              <td>
                <div className="flex justify-center p-2 rounded-2xl bg-blue-200">
                  In Stock
                </div>
              </td>
              <td className="flex items-center justify-center pt-7 ">
                <div className="flex gap-5">
                  <Button className="bg-primary-admin">Activate</Button>

                  <Button variant="destructive">Delete</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
