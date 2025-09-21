"use client";
import React from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const Counter = ({ quantity, setQuantity, limit }) => {
  const addOne = () => {
    if (quantity < limit) {
      setQuantity((prev) => ++prev);
    }
  };

  const removeOne = () => {
    if (quantity > 0) setQuantity((prev) => --prev);
  };
  return (
    <div className="cart-count float-end me-2">
      <div className="flex flex-row gap-5">
        <Button onClick={removeOne}>-</Button>
        <Input
          type="text"
          className="w-20 flex items-center justify-center bg-white"
          value={quantity}
          readOnly={true}
        />
        <Button className="plus" onClick={addOne}>
          +
        </Button>
      </div>
    </div>
  );
};

export default Counter;
