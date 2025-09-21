import React from "react";
import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import MaintenanceButton from "@/components/admin/MaintenanceButton";

const Page = async () => {
  const response = await api.get("/admin/maintenance");

  return (
    <>
      <div className="flex flex-row gap-10">
        <form
          action={async () => {
            "use server";

            await signOut();
          }}
          className="mb-10"
        >
          <Button>Log out</Button>
        </form>
        <MaintenanceButton isMaintenance={response.data.isMaintenance} />
      </div>
    </>
  );
};

export default Page;
