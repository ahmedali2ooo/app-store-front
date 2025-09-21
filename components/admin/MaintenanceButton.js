"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { maintenance } from "@/lib/actions/websiteAction";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const MaintenanceButton = ({ isMaintenance }) => {
  const router = useRouter();

  const handleMaintenance = async () => {
    const result = await maintenance(isMaintenance);
    console.log(result.data);

    if (result.success) {
      toast({
        title: "Success",
        description: `${
          result.data.isMaintenance
            ? "The website shut down successfully"
            : "The website return to work"
        }`,
      });
      router.push("/");
    } else {
      toast({
        title: `Error during updating maintenance`,
        description: "An Error occurred",
        variant: "destructive",
      });
    }
  };
  return (
    <div>
      <Button onClick={handleMaintenance}>
        {isMaintenance ? "Open website for user" : "Shut down for maintenance"}
      </Button>
    </div>
  );
};

export default MaintenanceButton;
