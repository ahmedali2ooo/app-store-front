import React from "react";
import { Button } from "./ui/button";

const IntroSection = () => {
  return (
    <div className="container w-[1300px] bg-sky-950 ">
      <div className="flex flex-col justify-center items-center p-10">
        <h1 className="font-bebas-neue text-3xl text-white m-10">
          Contact with us
        </h1>
        <div className="flex flex-row justify-center items-center">
          <Button className="m-2">whats app</Button>
          <Button className="m-2">Call now</Button>
        </div>
      </div>
    </div>
  );
};

export default IntroSection;
