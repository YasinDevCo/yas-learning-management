// src/models/userCourseProgressModel.ts

import { Schema, model, Document } from "mongoose";

// اینترفیس‌ها برای تایپ‌های قوی TypeScript
export interface IChapterProgress {
  chapterId: string;
  completed: boolean;
}

export interface ISectionProgress {
  sectionId: string;
  chapters: IChapterProgress[];
}

export interface IUserCourseProgress extends Document {
  userId: string;
  courseId: string;
  enrollmentDate: string; // یا Date اگر بخوای تاریخ واقعی باشه
  overallProgress: number; // مثلاً درصد پیشرفت (0-100)
  sections: ISectionProgress[];
  lastAccessedTimestamp: string; // یا Date
  createdAt?: Date;
  updatedAt?: Date;
}

// اسکیماهای زیرمجموعه
const ChapterProgressSchema = new Schema<IChapterProgress>({
  chapterId: { type: String, required: true },
  completed: { type: Boolean, required: true },
});

const SectionProgressSchema = new Schema<ISectionProgress>({
  sectionId: { type: String, required: true },
  chapters: { type: [ChapterProgressSchema], default: [] },
});

// اسکیمای اصلی UserCourseProgress
const UserCourseProgressSchema = new Schema<IUserCourseProgress>(
  {
    userId: {
      type: String,
      required: true,
    },
    courseId: {
      type: String,
      required: true,
    },
    enrollmentDate: {
      type: String,
      required: true,
    },
    overallProgress: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    sections: {
      type: [SectionProgressSchema],
      default: [],
    },
    lastAccessedTimestamp: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // خودکار createdAt و updatedAt اضافه می‌کنه
  }
);

// ایندکس‌ها برای عملکرد بهتر (معادل hashKey + rangeKey در DynamoDB)

// ایندکس ترکیبی منحصر به فرد: هر کاربر فقط یک پیشرفت برای هر دوره داشته باشه
UserCourseProgressSchema.index({ userId: 1, courseId: 1 }, { unique: true });

// ایندکس‌های اضافی برای کوئری‌های رایج
UserCourseProgressSchema.index({ userId: 1 });
UserCourseProgressSchema.index({ courseId: 1 });
UserCourseProgressSchema.index({ lastAccessedTimestamp: -1 }); // برای مرتب‌سازی بر اساس آخرین دسترسی

// ایجاد مدل
const UserCourseProgress = model<IUserCourseProgress>(
  "UserCourseProgress",
  UserCourseProgressSchema
);

export default UserCourseProgress;