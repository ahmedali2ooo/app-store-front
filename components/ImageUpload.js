"use client";

import React, { useEffect, useRef, useState } from "react";
import { IKImage, ImageKitProvider, IKUpload } from "imagekitio-next";

import config from "@/lib/config";
import { Button } from "./ui/button";
import Image from "next/image";

import { toast } from "@/hooks/use-toast";

import { AvatarFallback, Avatar, AvatarImage } from "./ui/avatar";

const {
  env: {
    imageKit: { publicKey, urlEndpoint },
  },
} = config;

// "https://app-store-hazel-three.vercel.app/api/imageKit"

const authenticator = async () => {
  try {
    const response = await fetch(
      "https://app-store-hazel-three.vercel.app/api/imageKit"
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Request failed with status ${response.status}: ${errorText}`
      );
    }

    const data = await response.json();
    const { signature, expire, token } = data;
    return { signature, expire, token };
  } catch (error) {
    throw new Error(`Authentication request failed: ${error.message}`);
  }
};

const ImageUpload = ({ onFilesChange, productImages }) => {
  const ikUploadRef = useRef(null);
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (productImages) {
      setFiles(productImages);
    }
  }, [productImages]);

  const onError = (error) => {
    toast({
      title: "Image uploaded failed ",
      description: " Your image could not be upload. Please try again",
      variant: "destructive",
    });
  };

  const onSuccess = (res) => {
    const newFiles = [...files, res];

    setFiles(newFiles);
    onFilesChange(newFiles);

    toast({
      title: "Image uploaded successfully ",
      description: `${res.filePath} uploaded successfully`,
    });
  };

  const handleDelete = async (fileId) => {
    try {
      const res = await fetch("/api/imageKit/delete", {
        method: "DELETE",
        body: JSON.stringify({ fileId }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error?.message || "Failed to delete");

      const updatedFiles = files.filter((file) => file.fileId !== fileId);
      setFiles(updatedFiles);
      onFilesChange(updatedFiles);

      toast({
        title: "Image deleted successfully",
        description: "Image deletion Done.",
      });
    } catch (err) {
      toast({
        title: "Failed to delete image",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  return (
    <ImageKitProvider
      publicKey={publicKey}
      urlEndpoint={urlEndpoint}
      authenticator={authenticator}
    >
      <IKUpload
        className="hidden"
        ref={ikUploadRef}
        multiple
        onSuccess={onSuccess}
        onError={onError}
        fileName="product-upload.png"
        isPrivateFile={false}
        onChange={(e) => {
          const filesArray = Array.from(e.target.files);

          const validExtensions = [
            "image/jpeg",
            "image/png",
            "image/jpg",
            "image/webp",
          ];
          const maxSizeInBytes = 5 * 1024 * 1024; // 5MB
          const maxFiles = 5;

          const imageFiles = filesArray.filter((file) => {
            const isValidType = validExtensions.includes(file.type);
            const isValidSize = file.size <= maxSizeInBytes;
            return isValidType && isValidSize;
          });

          if (files.length + imageFiles.length > maxFiles) {
            toast({
              title: "Upload Limit Reached",
              description: `You can only upload up to ${maxFiles} images.`,
              variant: "destructive",
            });
            e.target.value = "";
            return;
          }
          if (imageFiles.length !== filesArray.length) {
            toast({
              title: "Invalid File(s)",
              description: `Only .jpg, .jpeg, .png, .webp images under 5MB are allowed.`,
              variant: "destructive",
            });
            e.target.value = "";
            return;
          }
        }}
      />
      <Button
        className="upload-btn"
        onClick={(e) => {
          e.preventDefault();
          if (ikUploadRef.current) {
            ikUploadRef.current.click();
          }
        }}
      >
        <Image
          src="/icons/upload.svg"
          alt="upload"
          width={20}
          height={20}
          className="object-contain"
        />

        <p className="text-base text-light-100">Upload a File</p>
        {files && <p className="upload-filename"> {files.filePath}</p>}
      </Button>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
        {files.map((file, idx) => (
          <div className=" flex flex-row gap-5 relative border-solid border-red-100 ">
            <IKImage
              key={idx}
              alt={file.filePath}
              path={file.filePath}
              width={300}
              height={200}
              className="rounded-lg shadow-md"
            />
            <Avatar
              onClick={() => handleDelete(file.fileId)}
              className="absolute top-0 w-7 h-7 right-0 border-none bg-red-200 rounded-[50] p-2 cursor-pointer "
            >
              <AvatarImage src="/icons/cross.svg" />
              <AvatarFallback>Delete</AvatarFallback>
            </Avatar>
          </div>
        ))}
      </div>
    </ImageKitProvider>
  );
};

export default ImageUpload;
