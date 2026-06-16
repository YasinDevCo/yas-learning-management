"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { useCreateStripePaymentIntentMutation } from "@/state/api";

export default function TestStripe() {
  const { getToken } = useAuth();
  const [createPaymentIntent] = useCreateStripePaymentIntentMutation();

  useEffect(() => {
    const run = async () => {
      const token = await getToken();
      console.log("Clerk token:", token);

      // فقط مقدار amount را ارسال کنید
      const res = await createPaymentIntent({ amount: 1000 });
      console.log("Stripe PaymentIntent:", res);
    };
    run();
  }, [getToken, createPaymentIntent]);

  return <div>Testing Stripe PaymentIntent... Check console</div>;
}