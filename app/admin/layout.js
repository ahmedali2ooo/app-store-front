import React from "react";
import "@/styles/admin.css";
import { auth } from "@/auth";
import SideBar from "@/components/admin/SideBar";
import Header from "@/components/admin/Header";
import { redirect } from "next/navigation";

const Layout = async ({ children }) => {
  const session = await auth();

  if (session?.user?.role !== "admin") redirect("/");

  return (
    <main className="flex min-h-screen w-full flex-row">
      <SideBar session={session} />

      <div className="admin-container">
        <Header session={session} />
        {children}
      </div>
    </main>
  );
};

export default Layout;
