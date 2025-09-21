import { auth } from "@/auth";
import Image from "next/image";
import { redirect } from "next/navigation";
import React from "react";

const Layout = async ({ children }) => {
  const session = await auth();

  if (session) redirect("/");
  return (
    <main className="auth-container">
      <section className="auth-illustration"></section>
      <section className="auth-form">
        <div className="auth-box">
          <div className="flex flex-row gap-3">
            <Image
              src="/icons/logo (2).svg"
              alt="logo"
              width={37}
              height={37}
            />
            <h1 className="text-2xl font-semibold text-white">E-commerce</h1>
          </div>
          <div>{children}</div>
        </div>
      </section>
    </main>
  );
};

export default Layout;
