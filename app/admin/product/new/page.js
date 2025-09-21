"use client";
import { useForm } from "react-hook-form";
import { Card } from "@/components/ui/card";
import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addProductSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { PRODUCT_FIELD_NAMES, PRODUCT_FIELD_TYPES } from "@/constants";
import ImageUpload from "@/components/ImageUpload";
import {
  addProduct,
  fetchOneProduct,
  updateProduct,
} from "@/lib/actions/productAction";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import { fetchCategory } from "@/lib/actions/categoryAction";
import { useRouter, useSearchParams } from "next/navigation";
import ImageRender from "@/components/ImageRender";

const defaultValues = {
  productImages: [],
  productName: "",
  category: "",
  subCategory: "",
  description: "",
  price: "",
  discount: "",
  color: "",
  quantity: "",
};

const Page = () => {
  const [categories, setCategories] = useState([]);
  const [productData, setProductData] = useState({});
  const router = useRouter();
  const query = useSearchParams();
  const id = query.get("id");

  const form = useForm({
    resolver: zodResolver(addProductSchema),
    defaultValues,
  });

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;

      const data = await fetchOneProduct(id);

      const product = {
        ...data[0],
        category: data[0].category._id,
      };
      setProductData(product);
      form.reset(product);
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    const loadCategories = async () => {
      const data = await fetchCategory(1, 8);
      setCategories(data.data);
    };
    loadCategories();
  }, []);

  const onSubmit = async (values) => {
    if (values.productImages.length) {
      const result = id
        ? await updateProduct(values, id)
        : await addProduct(values);

      if (result.success) {
        toast({
          title: "Success",
          description: `Product successfully ${id ? "updated" : "created"}`,
        });
        router.push("/admin/product/all");
      } else {
        toast({
          title: `Error in ${id ? "updated" : "created"} Product`,
          description: result.error ?? "An Error occurred",
          variant: "destructive",
        });
      }
    } else {
      toast({
        title: `Validation Error`,
        description: "Please add at least one Image",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <Button asChild className="back-btn">
        <Link href="/admin/product/all">Go Back</Link>
      </Button>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card className="p-10 flex flex-col  pl-[190px]">
            {Object.keys(defaultValues).map((fieldName) => (
              <FormField
                key={fieldName}
                control={form.control}
                name={fieldName}
                render={({ field }) => (
                  <FormItem className="pb-10">
                    <FormLabel className="mt-10 capitalize">
                      {PRODUCT_FIELD_NAMES[field.name]}
                    </FormLabel>
                    <FormControl>
                      {field.name === "productImages" ? (
                        <div className="flex flex-row gap-5 mt-4 rounded-xl p-4">
                          <ImageUpload
                            onFilesChange={field.onChange}
                            productImages={field.value}
                          />
                        </div>
                      ) : (
                        <div>
                          {field.name === "description" ? (
                            <div className="pb-10 w-fit">
                              <Textarea
                                rows="4"
                                type="string"
                                placeholder="Description"
                                className="w-[500px]"
                                {...field}
                              />
                            </div>
                          ) : (
                            <div>
                              {field.name === "category" ? (
                                <Select
                                  onValueChange={field.onChange}
                                  value={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select a category for your product" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {categories.map((category) => (
                                      <SelectItem
                                        key={category._id}
                                        value={category._id}
                                      >
                                        {category.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              ) : (
                                <div className=" w-fit">
                                  <Input
                                    required
                                    type={PRODUCT_FIELD_TYPES[field.name]}
                                    {...field}
                                    className="w-[500px]"
                                  />
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}

            <div className=" mt-[100px] flex flex-row justify-end gap-5">
              <Button className="px-10 bg-primary-admin" type="submit">
                Publish
              </Button>
              <Link href="/admin/product">
                <Button variant="outline">Cancel</Button>
              </Link>
            </div>
          </Card>
        </form>
      </Form>
    </>
  );
};

export default Page;
