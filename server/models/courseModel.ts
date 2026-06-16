// src/models/courseModel.ts

import { Schema, model, Document } from "mongoose";

// اول اینترفیس برای تایپ‌های TypeScript (اختیاری اما توصیه می‌شه)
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
  chapters: IChapter[];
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
  level: "Beginner" | "Intermediate" | "Advanced";
  status: "Draft" | "Published";
  sections: ISection[];
  enrollments: { userId: string }[];
  createdAt?: Date;
  updatedAt?: Date;
}

// اسکیماهای تو در تو
const CommentSchema = new Schema<IComment>({
  commentId: { type: String, required: true },
  userId: { type: String, required: true },
  text: { type: String, required: true },
  timestamp: { type: String, required: true }, // یا Date اگر بخوای تاریخ واقعی باشه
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

const CourseSchema = new Schema<ICourse>(
  {
    courseId: {
      type: String,
      required: true,
      unique: true, // جایگزین hashKey در DynamoDB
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
      enum: ["Beginner", "Intermediate", "Advanced"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Draft", "Published"],
      required: true,
      default: "Draft",
    },
    sections: { type: [SectionSchema], default: [] },
    enrollments: {
      type: [
        {
          userId: { type: String, required: true },
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true, // خودکار createdAt و updatedAt اضافه می‌کنه
  }
);

// ایجاد مدل
const Course = model<ICourse>("Course", CourseSchema);

export default Course;