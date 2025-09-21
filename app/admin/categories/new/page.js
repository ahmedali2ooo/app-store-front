"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { addCategorySchema } from "@/lib/validations";
import Link from "next/link";
import {
  addCategory,
  fetchOneCategory,
  updateCategory,
} from "@/lib/actions/categoryAction";
import { useRouter, useSearchParams } from "next/navigation";

const defaultValue = {
  name: "",
};

const Page = () => {
  const router = useRouter();
  const query = useSearchParams();
  const id = query.get("id");

  const form = useForm({
    resolver: zodResolver(addCategorySchema),
    defaultValues: defaultValue,
  });

  useEffect(() => {
    const fetchCategory = async () => {
      if (!id) return;

      const data = await fetchOneCategory(id);

      const category = {
        ...data.data[0],
      };

      form.reset(category);
    };

    fetchCategory();
  }, [id]);

  const handleSubmit = async (values) => {
    const result = id
      ? await updateCategory(values, id)
      : await addCategory(values);
    if (result.success) {
      toast({
        title: "Success",
        description: `${
          id
            ? "You have successfully updated you category"
            : "You have successfully created new Category"
        }`,
      });
      router.push("/admin/categories");
    } else {
      toast({
        title: `Error in ${id ? "updating" : " creating"} category`,
        description: result.message ?? "An Error occurred",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <Button asChild className="back-btn">
        <Link href="/admin/categories">Go Back</Link>
      </Button>
      <div className="container w-[500px]">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6 w-auto"
          >
            <FormField
              control={form.control}
              name={"name"}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="capitalize">Category Name</FormLabel>
                  <FormControl>
                    <Input
                      required
                      type={"text"}
                      {...field}
                      className="min-h-14 border-none text-base font-bold placeholder:font-normal text-black placeholder:text-light-100 focus-visible:ring-0 focus-visible:shadow-none bg-dark-300 !important bg-white"
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="form-btn">
              {id ? "Update category" : "Add Category"}
            </Button>
          </form>
        </Form>
      </div>
    </>
  );
};

export default Page;
