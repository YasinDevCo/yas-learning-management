"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

const CompletionPage = () => {
  return (
    <div className="completion">
      <div className="completion__content">
        <div className="completion__icon">
          <Check className="w-16 h-16" />
        </div>
        <h1 className="completion__title">تکمیل شد</h1>
        <p className="completion__message">
          🎉 خرید دوره با موفقیت انجام شد! 🎉
        </p>
      </div>
      <div className="completion__support">
        <p>
          نیاز به کمک دارید؟ با{" "}
          <Button variant="link" asChild className="p-0 m-0 text-primary-700">
            <a href="mailto:support@example.com">پشتیبانی مشتری</a>
          </Button>{" "}
          تماس بگیرید.
        </p>
      </div>
      <div className="completion__action">
        <Link href="/user/courses" scroll={false}>
          رفتن به دوره‌ها
        </Link>
      </div>
    </div>
  );
};

export default CompletionPage;