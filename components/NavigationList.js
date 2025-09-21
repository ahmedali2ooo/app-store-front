import React from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { Button } from "./ui/button";

const NavigationList = ({ categories }) => {
  return (
    <div className="flex flex-wrap gap-5 items-center justify-center p-24">
      <Link href="/categories">
        <Button>All PRODUCTS </Button>
      </Link>
      {categories?.map((category) => (
        <NavigationMenu key={category.id}>
          <Link
            href={{
              pathname: "/categories",
              query: { categoryName: category.name },
            }}
          >
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              {category.name}
            </NavigationMenuLink>
          </Link>
        </NavigationMenu>
      ))}
    </div>
  );
};

export default NavigationList;
