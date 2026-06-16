"use client"
import Header from '@/components/Header'
import Loading from '@/components/Loading'
import Toolbar from '@/components/Toolbar'
import { Button } from '@/components/ui/button'
import { useCreateCourseMutation, useDeleteCourseMutation, useGetCoursesQuery } from '@/state/api'
import { useClerk } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'

const Courses = () => {
    const router = useRouter()
    const { user } = useClerk()
    const { data: courses, isLoading, isError } = useGetCoursesQuery({ category: "all" })
    const [createCourse] = useCreateCourseMutation()
    const [deleteCourse] = useDeleteCourseMutation()

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    const filteredCourses = useMemo(() => {
        if (!courses) return [];

        return courses.filter((course) => {
            const matchesSearch = course.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase());
            const matchesCategory =
                selectedCategory === "all" || course.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [courses, searchTerm, selectedCategory]);

    const handleEditCourse = (course: Course) => {
        router.push(`/teacher/courses/${course.courseId}/edit`);
    }
    const handleDeleteCourse = async (course: Course) => {
        if (confirm("ایا مطمئن هستید که میخواهید این دوره را حذف کنید؟")) {
            await deleteCourse(course.courseId).unwrap();
        }
    }
    const handleCreateCourse = async () => {
        if (!user) return;
        const result = await createCourse({
            teacherId: user.id,
            teacherName: user.firstName || "مدرس ناشناس",
        }).unwrap();
        router.push(`/teacher/courses/${result.courseId}`);
    }

    if (isLoading) return <Loading />
    if (isError || !courses) return <div>خطا در بارگذاری دوره ها</div>

    return (
        <div className="teacher-courses">
            <Header
                title='دوره ها'
                subtitle='دوره‌های خود را مرور و مدیریت کنید'
                rightElement={
                    <Button
                        onClick={handleCreateCourse}
                        className='teacher-courses__header'
                    >ایجاد دوره</Button>
                }
            />
            <Toolbar
                onSearch={setSearchTerm}
                onCategoryChange={setSelectedCategory}
            />
        </div>
    )
}

export default Courses
