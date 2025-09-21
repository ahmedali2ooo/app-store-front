"use client";
import { useSearchParams } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { payByStripe } from "@/lib/actions/orderAction";
import PopUp from "@/components/PopUp";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Link from "next/link";

const Page = () => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [showPopUp, setShowPopUp] = useState(false);
  const [url, setUrl] = useState("");

  const handleStripePay = async () => {
    const result = await payByStripe(orderId);

    if (result.success) {
      setShowPopUp(true);
      setUrl(result.data.url);
    }
  };

  return (
    <div className="container w-[1300px]">
      <AlertDialog open={showPopUp} onOpenChange={setShowPopUp}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Payment confirmation</AlertDialogTitle>
            <AlertDialogDescription>
              Please click continue to move to the stripe page
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Link href={url}>
              <AlertDialogAction>Continue</AlertDialogAction>
            </Link>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Card className="flex flex-col w-1/3 m-auto text-purple-800 bg-sky-950 border-none">
        <Button className="px-20 py-8 m-5">
          <Image src="/icons/paypal.svg" width={40} height={40} alt="paypal" />
          Pay by Paypal
        </Button>
        <Button className="px-20 py-8 m-5" onClick={handleStripePay}>
          <Image src="/icons/stripe.svg" width={40} height={40} alt="stripe" />
          Pay by Stripe
        </Button>
      </Card>
    </div>
  );
};

export default Page;
