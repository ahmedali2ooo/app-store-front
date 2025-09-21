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
import { FIELD_NAMES, FIELD_TYPES, UPDATE_FIELD_NAMES } from "@/constants";
import { signUpSchema, updateUserSchema } from "@/lib/validations";
import { useForm } from "react-hook-form";
import ImageUpload from "./ImageUpload";
import { updateUserData } from "@/lib/actions/auth";

const defaultValues = {
  fullName: "",
  email: "",
  password: "",
  profileImage: [],
};

const UserInfoForm = () => {
  const form = useForm({
    resolver: zodResolver(updateUserSchema),
    defaultValues: defaultValues,
  });

  const handleSubmit = async (values) => {
    const result = await updateUserData(values);
  };
  return (
    <div className="flex flex-col gap-4">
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
                    {UPDATE_FIELD_NAMES[field.name]}
                  </FormLabel>
                  <FormControl>
                    {field.name === "profileImage" ? (
                      <div className="flex flex-row gap-5 mt-4 rounded-xl p-4">
                        <ImageUpload onFilesChange={field.onChange} />
                      </div>
                    ) : (
                      <Input
                        required
                        type={FIELD_TYPES[field.name]}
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
            update your info
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default UserInfoForm;
