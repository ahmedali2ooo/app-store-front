"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React, { use, useEffect, useRef, useState } from "react";
import Pagination from "@/components/admin/Pagination";
import { deleteProduct, fetchProducts } from "@/lib/actions/productAction";
import ImageRender from "@/components/ImageRender";
import PopUp from "@/components/PopUp";
import { cn } from "@/lib/utils";
import { ProductsLink } from "@/constants";
import { usePathname } from "next/navigation";

const Page = ({ params }) => {
  const Params = use(params);
  const filter = Params.filter;
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState("");
  const pathName = usePathname();

  const tableRef = useRef(null);

  useEffect(() => {
    const loadProducts = async () => {
      const result = await fetchProducts(page, filter);

      setProducts(result.data);
      setMeta(result.meta);
    };
    loadProducts();
    tableRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [page]);

  return (
    <>
      <section className="flex flex-wrap gap-5 items-center justify-center rounded-xl p-7 mb-5 ">
        <div className="flex flex-col w-full gap-10 mb-10">
          <div className="grid grid-cols-3 gap-10">
            {ProductsLink.map((link) => {
              const isSelected =
                (link.route !== "/admin" &&
                  pathName.includes(link.route) &&
                  link.route.length > 1) ||
                pathName === link.route;
              return (
                <div
                  className={cn(
                    "admin-cards",
                    isSelected && "bg-primary-admin shadow-sm"
                  )}
                  key={link.text}
                >
                  <h2
                    // className=
                    className={cn(
                      isSelected
                        ? "text-white font-semibold text-lg mb-5"
                        : "text-dark font-semibold text-lg mb-5"
                    )}
                  >
                    {link.text} Products
                  </h2>
                  <Link href={link.route}>
                    <Button className="bg-light-300 text-blue-800">
                      View All
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section ref={tableRef} className="w-full rounded-xl bg-white p-7">
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <h2 className="text-xl font-semibold "> {filter} Products</h2>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-10">
          <Button className="bg-primary-admin" asChild>
            <Link href="/admin/product/new" className="text-white">
              + Create new Product
            </Link>
          </Button>
        </div>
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
                <tr key={product._id}>
                  <td>
                    <div className="flex flex-row items-center gap-3 rounded-50 ">
                      <ImageRender
                        src={product?.productImages[0].filePath}
                        width={40}
                        height={60}
                      />
                      <div className="flex flex-col max-md:hidden ">
                        <p className="font-medium text-dark-200">
                          {product.productName}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>{product.createdAt.toString().slice(0, 10)}</td>
                  <td>{product.quantity}</td>
                  <td>{product.price}</td>
                  <td>{product.sold}</td>
                  <td>
                    {product.quantity === 0 ? (
                      <div className="flex justify-center p-2 rounded-2xl bg-red-200 text-red-800 font-semibold">
                        Out of Stock
                      </div>
                    ) : product.quantity < product.sold ? (
                      <div className="flex justify-center p-2 rounded-2xl bg-yellow-200 text-yellow-800 font-semibold">
                        Low Stock
                      </div>
                    ) : (
                      <div className="flex justify-center p-2 rounded-2xl bg-green-200 text-green-800 font-semibold">
                        In Stock
                      </div>
                    )}
                  </td>
                  <td className="flex items-center justify-center pt-7 ">
                    <div className="flex gap-5">
                      <Link
                        href={{
                          pathname: "/admin/product/new",
                          query: { id: product._id },
                        }}
                      >
                        <Button className="bg-primary-admin">Update</Button>
                      </Link>

                      <PopUp
                        title={"delete"}
                        variant={"destructive"}
                        description={
                          "This action cannot be undone. This will permanently delete your product and remove from server. "
                        }
                        action={async () => {
                          await deleteProduct(product._id).then();
                          const data = await fetchProducts(page);
                        }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} setPage={setPage} meta={meta} />
        <div className="flex align-center justify-center">
          <h3 className="text-l font-bold">
            Page Number {meta.currentPage} of {meta.noOfPages}
          </h3>
        </div>
      </section>
    </>
  );
};

export default Page;
