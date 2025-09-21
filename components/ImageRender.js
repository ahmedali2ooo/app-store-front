"use client";
import React from "react";
import { IKImage, ImageKitProvider, IKUpload } from "imagekitio-next";
import config from "@/lib/config";
import { cn } from "@/lib/utils";

const {
  env: {
    imageKit: { publicKey, urlEndpoint },
  },
} = config;

//  https://app-store-hazel-three.vercel.app/api/imageKit
// http://localhost:3000/api/imageKit

const authenticator = async () => {
  try {
    const response = await fetch("https://app-store-hazel-three.vercel.app/api/imageKit");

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

const ImageRender = ({ src, width, height, style = "", edit = false }) => {
  return (
    <div>
      <ImageKitProvider
        publicKey={publicKey}
        urlEndpoint={urlEndpoint}
        authenticator={authenticator}
      >
        <div className="relative">
          <IKImage
            alt={"product Image"}
            path={src}
            width={width}
            height={height}
            className={cn("object-fill rounded-xl ", style)}
          />
        </div>
      </ImageKitProvider>
    </div>
  );
};

export default ImageRender;
