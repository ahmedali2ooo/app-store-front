import Image from "next/image";
import React from "react";
import { Input } from "../ui/input";

const Search = ({ placeholder }) => {
  return (
    <div className=" flex items-center gap-3 p-3 bg-light-300 rounded-xl">
      <Image src={"/icons/search.svg"} width={25} height={25} />
      <Input placeholder={placeholder} className="border-none w-full" />
    </div>
  );
};

export default Search;
