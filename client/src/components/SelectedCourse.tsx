import React from "react";
import { Button } from "./ui/button";
import AccordionSections from "./AccordionSections";

const SelectedCourse = ({ course, handleEnrollNow }: SelectedCourseProps) => {
  return (
    <div className="overflow-hidden py-9 px-9">
      <div>
        <h2 className="text-white-50 font-semibold text-3xl">{course.title}</h2>
        <p className="text-gray-400 text-sm pt-3">
          توسط {course.teacherName} |{" "}
          <span className="font-bold text-gray-300">
            {course?.enrollments?.length}
          </span>
        </p>
      </div>

      <div className="mt-5">
        <p className="text-gray-500 mb-4">{course.description}</p>
        <div className="mt-6">
          <h4 className="text-white-50/90 font-semibold mb-2"></h4>
          <AccordionSections sections={course.sections} />
        </div>
        <hr className="mt-5 border-primary-600" />
        <div className="flex justify-between items-center mt-5">
          <span className="text-primary-500 font-semibold text-2xl">
            {course.price}
          </span>
          <Button
            onClick={() => handleEnrollNow(course.courseId)}
            className="
                    bg-primary-700 hover:bg-primary-600
                    "
          >
            همین حالا ثبت نام کنید
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SelectedCourse;
