// src/models/courseModel.ts

import { Schema, model, Document } from "mongoose";

// اینترفیس‌ها – اینجا هم باید فارسی باشه تا با اسکیما هماهنگ باشه
export interface IComment {
  commentId: string;
  userId: string;
  text: string;
  timestamp: string;
}

export interface IChapter {
  chapterId: string;
  type: "Text" | "Quiz" | "Video";
  title: string;
  content: string;
  comments?: IComment[];
  video?: string;
}

export interface ISection {
  sectionId: string;
  sectionTitle: string;
  sectionDescription?: string;
  chapters?: IChapter[];
}

export interface ICourse extends Document {
  courseId: string;
  teacherId: string;
  teacherName: string;
  title: string;
  description?: string;
  category: string;
  image?: string;
  price?: number;
  level: "مبتدی" | "متوسط" | "پیشرفته";        // ← فارسی شد
  status: "پیش‌نویس" | "منتشرشده";               // ← فارسی شد
  sections?: ISection[];
  enrollments?: { userId: string }[];
  createdAt?: Date;
  updatedAt?: Date;
}

// اسکیماهای زیرمجموعه
const CommentSchema = new Schema<IComment>({
  commentId: { type: String, required: true },
  userId: { type: String, required: true },
  text: { type: String, required: true },
  timestamp: { type: String, required: true },
});

const ChapterSchema = new Schema<IChapter>({
  chapterId: { type: String, required: true },
  type: { type: String, enum: ["Text", "Quiz", "Video"], required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  comments: { type: [CommentSchema], default: [] },
  video: { type: String },
});

const SectionSchema = new Schema<ISection>({
  sectionId: { type: String, required: true },
  sectionTitle: { type: String, required: true },
  sectionDescription: { type: String },
  chapters: { type: [ChapterSchema], default: [] },
});

// اسکیمای اصلی Course
const CourseSchema = new Schema<ICourse>(
  {
    courseId: {
      type: String,
      required: true,
      unique: true,
    },
    teacherId: { type: String, required: true },
    teacherName: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
    category: { type: String, required: true },
    image: { type: String },
    price: { type: Number },
    level: {
      type: String,
      enum: ["مبتدی", "متوسط", "پیشرفته"],
      required: true,
    },
    status: {
      type: String,
      enum: ["پیش‌نویس", "منتشرشده"],
      required: true,
      default: "پیش‌نویس",
    },
    sections: { type: [SectionSchema], default: [] },
    enrollments: {
      type: [
        new Schema({
          userId: { type: String, required: true },
        }),
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// ایندکس‌های مفید
CourseSchema.index({ courseId: 1 }, { unique: true });
CourseSchema.index({ teacherId: 1 });
CourseSchema.index({ category: 1 });
CourseSchema.index({ status: 1 });
CourseSchema.index({ level: 1 });

// ایجاد مدل
const Course = model<ICourse>("Course", CourseSchema);

export default Course;