"use client";
import React from "react";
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
import { Input } from "@/components/ui/input";
import {
  CONTACT_NAMES,
  CONTACT_TYPES,
  FIELD_NAMES,
  FIELD_TYPES,
} from "@/constants";
import { contactSchema, signUpSchema } from "@/lib/validations";
import { useForm } from "react-hook-form";
import { Textarea } from "./ui/textarea";

const defaultValues = {
  fullName: "",
  email: "",
  phoneNo: "",
  message: "",
};

const ContactForm = () => {
  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: defaultValues,
  });
  const handleSubmit = async (values) => {
    console.log(values);
  };

  return (
    <div className="flex flex-col mt-20">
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
                    {CONTACT_NAMES[field.name]}
                  </FormLabel>
                  <FormControl>
                    {field.name === "message" ? (
                      <div className="">
                        <Textarea
                          rows="4"
                          type="string"
                          placeholder="Message"
                          //   className="w-full border-2 border-solid border-blue-400"
                          className="form-input"
                          {...field}
                        />
                      </div>
                    ) : (
                      <Input
                        required
                        type={CONTACT_TYPES[field.name]}
                        {...field}
                        className="form-input"
                      />
                    )}
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <Button type="submit" className="form-btn">
            Contact with us
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ContactForm;
