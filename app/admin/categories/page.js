"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Pagination from "@/components/admin/Pagination";
import { deleteCategory, fetchCategory } from "@/lib/actions/categoryAction";
import { toast } from "@/hooks/use-toast";
import PopUp from "@/components/PopUp";

const Page = () => {
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState("");

  useEffect(() => {
    const loadCategories = async () => {
      const data = await fetchCategory(page);

      setCategories(data.data);
      setMeta(data.meta);
    };
    loadCategories();
  }, [page]);

  const deleteOneCategory = async (id) => {
    const result = await deleteCategory(id);

    if (result.success) {
      toast({
        title: "Success",
        description: "You have successfully delete this category",
      });

      const data = await fetchCategory(1, 8);
      setCategories(data.data);
    } else {
      toast({
        title: `Error`,
        description:
          result.error ?? "An Error occurred while deleting this category",
        variant: "destructive",
      });
    }
  };

  return (
    <section className="w-full rounded-xl bg-white p-7">
      <div className="flex flex-wrap items-center gap-2 mb-10">
        <h2 className="text-xl font-semibold"> All Category</h2>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-10">
        <Button className="bg-primary-admin" asChild>
          <Link href="/admin/categories/new" className="text-white">
            + Create new category
          </Link>
        </Button>
      </div>
      <div className="mt-7 w-full overflow-hidden">
        <table className="w-full">
          <thead className=" bg-light-300 rounded-xl w-full">
            <tr>
              <td> Category Name</td>
              <td> Created At</td>
              <td>Action</td>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category._id}>
                <td>{category.name}</td>
                <td>{category.createdAt.toString().slice(0, 10)}</td>
                <td className="flex items-center justify-center pt-7 ">
                  <div className="flex gap-5">
                    <Link
                      href={{
                        pathname: "/admin/categories/new",
                        query: { id: category._id },
                      }}
                    >
                      <Button className="bg-primary-admin">Update</Button>
                    </Link>
                    <PopUp
                      title={"Delete"}
                      variant={"destructive"}
                      description={
                        "This action cannot be undone. This will permanently delete your category and remove from server. "
                      }
                      action={async () => {
                        deleteOneCategory(category._id);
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
  );
};

export default Page;
