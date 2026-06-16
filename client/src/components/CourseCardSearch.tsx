import Image from "next/image";

const CourseCardSearch = ({
  course,
  isSelected,
  onClick,
}: SearchCourseCardProps) => {
  return (
    <div
      onClick={onClick}
      className={`
        group relative bg-customgreys-secondarybg 
        overflow-hidden rounded-lg border-2 
        h-full flex flex-col cursor-pointer
        transition-all duration-300
        ${
          isSelected
            ? "border-primary-600 shadow-lg shadow-primary-600/20"
            : "border-transparent hover:border-primary-600/30 hover:shadow-md"
        }
        hover:bg-white-50/10
      `}
    >
      {/* تصویر دوره */}
      <div className="relative w-full pt-[56.25%] overflow-hidden bg-black/5">
        <Image
          unoptimized
          src={course.image}
          alt={course?.title ?? "دوره آموزشی"}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* محتوای متنی */}
      <div className="flex flex-col flex-1 p-4 ">
        {/* عنوان و توضیحات */}
        <div className="mb-3 ">
          <h2 className="font-bold text-lg line-clamp-1 text-white-50">
            {course?.title}
          </h2>
          <p className="text-sm text-white-50 mt-1 line-clamp-2">
            {course?.description}
          </p>
        </div>

        {/* اطلاعات مدرس و قیمت */}
        <div className="mt-4 space-y-2">
          <p className="text-sm text-customgreys-dirtyGrey ">
            <span> مدرس: {course?.teacherName}</span>
          </p>

          <div className="flex items-center justify-between">
            <span className="text-sm text-customgreys-dirtyGrey">
              {course?.enrollments?.length ?? 0} نفر
            </span>
            <span className="text-primary-500 font-bold text-lg">
              {course?.price} تومان
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCardSearch;
