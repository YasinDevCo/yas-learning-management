"use client";

import { useCarousel } from "@/hooks/useCarousel";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import pic1 from "../../../../public/hero1.jpg";
import pic2 from "../../../../public/hero2.jpg";
import pic3 from "../../../../public/hero3.jpg";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen } from "lucide-react";
import { useGetCoursesQuery } from "@/state/api";
import CourseCardSearch from "@/components/CourseCardSearch";
import { useRouter } from "next/navigation";

const images = [pic1, pic2, pic3] as const;

const categories = [
  { name: "توسعه وب", title: "Web Development" },
  { name: "علم داده", title: "Data Science" },
  { name: "ریاکت و نکست جی‌اس", title: "React & Next.js" },
  { name: "طراحی گرافیک", title: "Graphic Design" },
  { name: "برنامه‌نویسی بک‌اند", title: "Backend Development" },
];

const LoadingSkeleton = () => {
  return (
    <div className=" w-3/4">
      <div className="flex items-center justify-center mt-12 h-[500px] rounded-lg bg-customgreys-secondarybg">
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-8 text-center">
          <Skeleton className="h-8 w-48 mb-4"></Skeleton>
          <Skeleton className="h-4 w-96 mb-2"></Skeleton>
          <Skeleton className="h-4 w-72 mb-8"></Skeleton>
          <Skeleton className="w-40 h-10"></Skeleton>
        </div>
      </div>

      <div className="mx-auto py-12 mt-10">
        <Skeleton className="h-6 w-48 mb-4"></Skeleton>
        <Skeleton className="h-4 w-full max-w-2xl mb-8"></Skeleton>

        <div className="flex flex-wrap gap-4 mb-8">
          {[1, 2, 3, 4, 5].map((_, index) => (
            <Skeleton key={index} className="w-24 h-6 rounded-full"></Skeleton>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((_, index) => (
            <Skeleton
              key={index}
              className="w-[100 % 4 - 10px] h-60 rounded-lg"
            ></Skeleton>
          ))}
        </div>
      </div>
    </div>
  );
};

const Landing = () => {
  const router = useRouter();
  const currentImage = useCarousel({
    totalItems: images.length,
    interval: 4000,
  });

  const { data, isLoading, isError } = useGetCoursesQuery({});

  const coursesList = data || [];
  const handleCourseClick = (courseId: string) => {
    router.push(`/search?id=${courseId}`);
  };
  if (isLoading) {
    return <LoadingSkeleton />;
  }
  return (
    <>
      {/* Hero Section */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-3/4 mx-auto"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mt-12 h-[500px] rounded-lg overflow-hidden bg-customgreys-secondarybg"
        >
          {/* Carousel Images */}
          <div className="absolute inset-0">
            {images.map((src, index) => (
              <Image
                key={index}
                src={src}
                alt={`Hero image ${index + 1}`}
                fill
                priority={index === 0}
                className={`object-cover transition-opacity duration-1000 ease-in-out ${
                  index === currentImage ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/80" />
          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">دوره ها</h1>
            <p className="text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
              این بخش شامل دوره های آموزشی متنوعی است که به شما کمک می کند
              مهارت‌های جدید یاد بگیرید و دانش خود را گسترش دهید.
              <br />
              هر دوره با دقت طراحی شده است تا بهترین تجربه یادگیری را برای شما
              فراهم کند.
            </p>
            <Link href="/search">
              <button className="flex gap-2 bg-primary-700 hover:bg-primary-600 transition-colors px-8 py-3 rounded-lg text-lg font-medium ">
                جستجو در دوره ها
                <BookOpen className="mt-0.5" size={20} />
              </button>
            </Link>
          </div>
        </motion.div>
        {/* Popular Courses Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ amount: 0.3, once: true }}
          className="mx-auto py-12 mt-10"
        >
          <h2 className="text-2xl font-semibold mb-4 text-right">
            دوره های محبوب
          </h2>
          <p className="text-customgreys-dirtyGrey mb-8">
            از مبتدی تا حرفه‌ای و در تمام حوزه‌های صنعتی، دوره‌هایی ویژه شما
            طراحی کرده‌ایم تا با اطمینان کامل مسیر یادگیری‌تان را طی کنید و به
            بهترین نتیجه برسید.
          </p>
          {/* Category Tags */}
          <div className="flex flex-wrap gap-4 mb-8">
            {categories.map((category) => (
              <span
                key={category.name}
                className="px-3 py-1 pt-2  bg-customgreys-secondarybg rounded-full text-sm "
              >
                {category.title}
              </span>
            ))}
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coursesList &&
              coursesList.slice(0, 4).map((course, index) => (
                <motion.div
                  key={course.courseId}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.2,
                  }}
                  viewport={{ amount: 0.4 }}
                >
                  <CourseCardSearch
                    course={course}
                    onClick={() => handleCourseClick(course.courseId)}
                  />
                </motion.div>
              ))}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Landing;
