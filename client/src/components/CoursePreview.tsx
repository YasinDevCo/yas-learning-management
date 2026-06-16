import { formatPrice } from "@/lib/utils";
import Image from "next/image";
import AccordionSections from "./AccordionSections";

const CoursePreview = ({ course }: CoursePreviewProps) => {
  console.log("course---->", course);

  const price = formatPrice(course?.price || 0);
  return (
    <div className="course-preview">
      <div className="course-preview__container">
        <div className="course-preview__image-wrapper">
          <Image
            src={course.image}
            alt="Course Preview"
            width={640}
            height={360}
            className="w-full"
          />
        </div>
        <div>
          <h2 className="course-preview__title">{course?.title}</h2>
          <p className="text-gray-400 text-md mb-4">
            مدرس : {course?.teacherName}
          </p>
          <p className="text-sm text-customgreys-dirtyGrey">
            {course?.description}
          </p>
        </div>

        <div>
          <h4 className="text-white-50/90 font-semibold mb-2">محتوای دوره</h4>
          <AccordionSections sections={course?.sections} />
        </div>
      </div>

      <div className="course-preview__container">
        <h3 className="text-xl mb-4">هزینه دوره (1 ایتم)</h3>
        <div className="flex justify-between mb-4 text-customgreys-dirtyGrey text-base">
          <span className="font-bold">1x {course?.title}</span>
          <span className="font-bold">{price}</span>
        </div>
        <div className="flex justify-between border-t border-customgreys-dirtyGrey pt-4">
          <span className="font-bold text-lg">جمع کل</span>
          <span className="font-bold text-lg">{price}</span>
        </div>
      </div>
    </div>
  );
};

export default CoursePreview;
