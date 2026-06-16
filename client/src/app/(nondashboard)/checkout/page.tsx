import { Suspense } from "react";
import CheckoutWizard from "./CheckoutWizard";

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>در حال بارگذاری صفحه تسویه حساب...</div>}>
      <CheckoutWizard />
    </Suspense>
  );
}