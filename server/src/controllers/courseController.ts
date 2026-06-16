
import { Request, Response } from "express";
import Course from "../models/courseModel";
import { v4 as uuidv4 } from "uuid";
import { getAuth } from "@clerk/express";

export const listCourses = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { category } = req.query;

  try {
    let courses;
    if (category && category !== "all" && category !== "") {
      courses = await Course.find({ category: category as string });
    } else {
      courses = await Course.find({});
    }

    res.status(200).json({
      message: "دوره‌ها با موفقیت دریافت شدند",
      data: courses,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "خطا در دریافت دوره‌ها",
      error: error.message,
    });
  }
};

export const getCourseById = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { courseId } = req.params;

  try {
    const course = await Course.findOne({ courseId });

    if (!course) {
      res.status(404).json({ message: "دوره مورد نظر یافت نشد" });
      return;
    }

    res.status(200).json({
      message: "دوره با موفقیت دریافت شد",
      data: course,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "خطا در دریافت دوره",
      error: error.message,
    });
  }
};


export const createCourse = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {
    const { teacherId, teacherName } = req.body
    if (!teacherId || !teacherName) {
      res.status(400).json({ message: "شناسه و نام مدرس الزامی است" });
      return;
    }
    const newCourse = new Course({
      courseId: uuidv4(),
      teacherId,
      teacherName,
      title: "دوره جدید",
      description: "",
      category: "Uncategorized",
      imgae: "",
      price: 0,
      level: "beginner",
      status: "Draft",
      sections: [],
      enrollments: [],
    });
    await newCourse.save();
    res.status(200).json({
      message: "دوره با موفقیت ایجاد شد",
      data: newCourse,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "خطا در دریافت دوره",
      error: error.message,
    });
  }
};


export const updateCourse = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { courseId } = req.params;
  const updateData = req.body;
  const { userId } = getAuth(req)

  try {
    const course = await Course.findOne({ courseId })
    if (!course) {
      res.status(404).json({ message: "دوره مورد نظر یافت نشد" });
      return;
    }
    if (course.teacherId !== userId) {
      res.status(403).json({ message: "شما اجازه ویرایش این دوره را ندارید" });
      return;
    }

    if (updateData.price) {
      const price = parseInt(updateData.price)
      if (isNaN(price)) {
        res.status(400).json({ message: "قیمت نامعتبر است", error: "Invalid price format" });

        return;
      }
      updateData.price = price
    }
    if (updateData.sections) {
      const sectionDate =
        typeof updateData.sections === "string"
          ? JSON.parse(updateData.sections)
          : updateData.sections

      updateData.sections = sectionDate.map((section: any) => ({
        ...section,
        sectionId: section.sectionId || uuidv4(),
        chapters: section.chapters.map((chapter: any) => ({
          ...chapter,
          chapterId: chapter.chapterId || uuidv4(),
        })),
      }))
    }
    Object.assign(course, updateData);
    await course.save();
    res.status(200).json({
      message: "دوره با موفقیت ویرایش شد",
      data: course,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "خطا در ویرایش دوره",
      error: error.message,
    });
  }
};

export const deleteCourse = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { courseId } = req.params;
  const { userId } = getAuth(req)

  try {
    const course = await Course.findOne({ courseId })
    if (!course) {
      res.status(404).json({ message: "دوره مورد نظر یافت نشد" });
      return;
    }
    if (course.teacherId !== userId) {
      res.status(403).json({ message: "شما اجازه حذف این دوره را ندارید" });
      return;
    }
    await Course.deleteOne({ courseId });
    res.status(200).json({
      message: "دوره با موفقیت حذف شد",
    });
  } catch (error: any) {
    res.status(500).json({
      message: "خطا در حذف دوره",
      error: error.message,
    });
  }
};