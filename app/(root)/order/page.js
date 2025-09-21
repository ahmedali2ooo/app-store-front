"use client";
import React from "react";
import { addressSchema } from "@/lib/validations";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ADDRESS_FIELD_NAMES } from "@/constants";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "next/navigation";
import { createOrder } from "@/lib/actions/orderAction";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const defaultValues = {
  state: "",
  street: "",
  description: "",
};
const Page = () => {
  const searchParams = useSearchParams();
  const cartId = searchParams.get("cartId");
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: defaultValues,
  });

  const handleSubmit = async (values) => {
    const result = await createOrder({
      cartId: [cartId],
      address: { ...values },
    });

    if (result.success) {
      toast({
        title: "Success",
        description:
          "you've complete all the steps successfully. please add the method to pay it ",
      });
      router.push(`/payment?orderId=${result.data.data._id}`);
    } else {
      toast({
        title: `Error in creating your order`,
        description: "An Error occurred",
        variant: "destructive",
      });
    }
  };
  return (
    <div className="container w-[1300px]">
      <div className="flex flex-row gap-10 items-center justify-center w-full ">
        <Card className="relative p-8 flex flex-col w-1/2 bg-sky-950 border-none">
          <p className="text-xl font-semibold pb-8 text-white">
            Complete your address info...
          </p>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-6 w-full"
            >
              {Object.keys(defaultValues).map((field) => (
                <FormField
                  key={field}
                  control={form.control}
                  name={field}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="capitalize text-white">
                        {ADDRESS_FIELD_NAMES[field.name]}
                      </FormLabel>
                      <FormControl>
                        <Input
                          required
                          type="text"
                          {...field}
                          className="form-input"
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
              <Button type="submit" className="form-btn">
                Create your order
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default Page;
