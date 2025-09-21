"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { cn, getInitials } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { fetchCartItems } from "@/lib/actions/cartAction";

const Header = ({ session }) => {
  const pathName = usePathname();
  const userId = session.user.id;

  const [cartItems, setCartItems] = useState([]);
  useEffect(() => {
    const fetchItems = async () => {
      const items = await fetchCartItems(userId);
      setCartItems(items.data);
    };
    fetchItems();
  }, [userId]);

  return (
    <header className="my-10 flex justify-between gap-5 ">
      <Link href="/">
        {/* <Image src="/icons/logo.svg" alt="logo" width={40} height={40} /> */}
        <h1 className="text-4xl cursor-pointer capitalize text-light-100">
          logo
        </h1>
      </Link>

      <ul className="flex flex-row items-center justify-center gap-5">
        <li>
          <Link
            href="/"
            className={cn(
              "text-base cursor-pointer capitalize",
              pathName === "/" ? "text-white font-bold" : "text-light-100"
            )}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/categories"
            className={cn(
              "text-base cursor-pointer capitalize",
              pathName === "/categories"
                ? "text-white font-bold"
                : "text-light-100"
            )}
          >
            Categories
          </Link>
        </li>{" "}
        <li>
          <Link
            href="/top-products"
            className={cn(
              "text-base cursor-pointer capitalize",
              pathName === "/top-products"
                ? "text-white font-bold"
                : "text-light-100"
            )}
          >
            Top Products
          </Link>
        </li>{" "}
        <li>
          <Link
            href={`/cart/${session?.user?.id}`}
            className={cn(
              "text-base cursor-pointer capitalize",
              pathName === `/cart/${session?.user?.id}`
                ? "text-white font-bold"
                : "text-light-100"
            )}
          >
            My Cart
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className={cn(
              "text-base cursor-pointer capitalize",
              pathName === "/contact"
                ? "text-white font-bold"
                : "text-light-100"
            )}
          >
            Contact
          </Link>
        </li>
      </ul>
      <div className=" flex flex-row gap-2 ">
        <div className="relative p-[6px] rounded-lg border-white bg-amber-100">
          <span className="absolute top-0 right-0 text-black text-xl font-medium">
            {cartItems.length}
          </span>

          <Link href={`/cart/${userId}`}>
            <Image src="/icons/cart.svg" alt="logo" width={30} height={30} />
          </Link>
        </div>

        <Link href={session.user.role === "admin" ? "/admin" : "/my-profile"}>
          <Avatar>
            <AvatarFallback className="bg-amber-100">
              {getInitials(session?.user?.name || "")}
            </AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
};

export default Header;
