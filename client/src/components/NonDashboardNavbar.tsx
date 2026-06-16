"use client";

import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import { Bell, BookOpen } from "lucide-react";
import Link from "next/link";
import { dark } from "@clerk/themes";
import { useEffect, useState } from "react";
const NonDashboardNavbar = () => {
  const { user } = useUser();
  const userRole = user?.publicMetadata?.userType as "student" | "teacher";
  // حالت برای تشخیص سایز صفحه (موبایل یا نه)
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640); // زیر sm (640px) = موبایل
    };

    handleResize(); // اولین بار
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <nav className="w-full flex justify-center bg-customgreys-primarybg ">
      <div className="flex justify-between items-center w-3/4 py-8">
        <div className="flex justify-between items-center gap-14">
          <Link
            href="/"
            className="font-bold text-lg sm:text-3xl hover:text-customgreys-dirtyGrey"
          >
            یاس لرن
          </Link>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Link
                href="/search"
                className="flex flex-row items-center bg-customgreys-secondarybg pl-[12px] sm:pl-14 pr-4 sm:pr-20 py-3 sm:py-4 rounded-xl text-customgreys-dirtyGrey hover:text-white hover:bg-customgreys-darkerGrey transition-all duration-300 text-sm sm:text-base gap-3"
                scroll={false}
              >
                {/* آیکن جستجو - همیشه در سمت چپ (در RTL سمت راست واقعی) */}
                <BookOpen
                  className="text-customgreys-dirtyGrey flex-shrink-0"
                  size={18}
                />

                {/* متن کامل فقط در سایز lg و بزرگ‌تر */}
                <span className="hidden lg:inline">جستوجوی دوره‌ها</span>

                {/* متن کوتاه فقط در سایز sm تا md (یعنی از 640px تا 1024px) */}
                <span className="hidden sm:inline lg:hidden">جستوجو</span>

                {/* در سایز زیر sm (موبایل کوچک) هیچ متنی نمایش داده نمی‌شود - فقط آیکن */}
              </Link>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <SignedIn>
            <UserButton
              appearance={{
                baseTheme: dark,
                elements: {
                  userButtonOuterIdentifier: "text-customgreys-dirtyGrey",
                  userButtonBox: "scale-90 sm:scale-100",
                },
              }}
              showName={!isMobile}
              userProfileMode="navigation"
              userProfileUrl={
                userRole === "teacher" ? "/teacher/profile" : "/user/profile"
              }
            />
          </SignedIn>
          <SignedOut>
            <Link
              href="/signin"
              className=" text-customgreys-dirtyGrey hover:bg-customgreys-darkerGrey hover:text-white-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md border-customgreys-dirtyGrey border-[1px] text-sm sm:text-base"
            >
              ورود
            </Link>
            <Link
              href="/signup"
              className="bg-indigo-600  px-3 sm:px-4 py-1.5 sm:py-2 rounded-md hover:bg-primary-600 hover:text-customgreys-primarybg text-sm sm:text-base"
            >
              ثبت نام
            </Link>
          </SignedOut>
          <button className="relative w-7 h-7 sm:w-8 sm:h-8 bg-gray-800 rounded-full flex items-center justify-center">
            <span className="absolute top-0 right-0 bg-blue-500 h-1.5 sm:h-2 w-1.5 sm:w-2 rounded-full"></span>
            <Bell className=" text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NonDashboardNavbar;
