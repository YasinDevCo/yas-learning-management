"use client";
import Error from "@/components/Error";
import Loading from "@/components/Loading";
import { useGetCoursesQuery } from "@/state/api";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import CourseCardSearch from "@/components/CourseCardSearch";
import SelectedCourse from "@/components/SelectedCourse";

const SearchContent = () => {
    const searchParams = useSearchParams();
    const id = searchParams.get("id");
    const { data, isLoading, isError } = useGetCoursesQuery({});
    const coursesList = data || [];
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const router = useRouter();

    useEffect(() => {
        if (!coursesList.length) return;
        if (id) {
            const course = coursesList.find((c) => c.courseId === id);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSelectedCourse(course || coursesList[0]);
        } else {
            setSelectedCourse(coursesList[0]);
        }
    }, [id, coursesList]);

    if (isLoading) {
        return <Loading />;
    }
    if (isError || !coursesList) return <Error />;

    const handleCourseSelected = (course: Course) => {
        setSelectedCourse(course);
        router.push(`/search?id=${course.courseId}`, {
            scroll: false,
        });
    };

    const handleCheckoutNow = (courseId: string) => {
        router.push(`/checkout?step=1&id=${courseId}&showSignUp=false`, {
            scroll: false,
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col  text-foreground h-full mx-auto w-3/4"
        >
            <h1 className="font-normal text-2xl mt-14 text-white-50">
                لیست دوره های فعال
            </h1>
            <h2 className="text-gray-500 mb-3">{coursesList.length} دوره فعال </h2>
            <div className=" w-full flex flex-col-reverse md:flex-row pb-8 pt-2 gap-8">
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                        duration: 0.5,
                    }}
                    viewport={{ amount: 0.4 }}
                    className="basis-3/5 grid grid-cols-1 xl:grid-cols-2 gap-6 auto-rows-fr"
                >
                    {coursesList.map((course) => (
                        <CourseCardSearch
                            key={course.courseId}
                            course={course}
                            isSelected={selectedCourse?.courseId === course.courseId}
                            onClick={() => handleCourseSelected(course)}
                        />
                    ))}
                </motion.div>
                {selectedCourse && (
                    <motion.div
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            duration: 0.5,
                            delay: 0.2,
                        }}
                        className="basis-3/5 grid grid-cols-1 xl:grid-cols-1 gap-6 auto-rows-frbasis-2/5 min-w-[350px] h-fit border-2 border-primary-600 bg-customgreys-secondarybg overflow-hidden rounded-lg"
                    >
                        <SelectedCourse
                            course={selectedCourse}
                            handleEnrollNow={handleCheckoutNow}
                        />
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default SearchContent;