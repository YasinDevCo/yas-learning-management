// src/models/transactionModel.ts

import { Schema, model, Document } from "mongoose";

// اینترفیس برای تایپ‌های قوی TypeScript (توصیه می‌شه)
export interface ITransaction extends Document {
  userId: string;
  transactionId: string;
  dateTime: string; // یا Date اگر بخوای تاریخ واقعی ذخیره کنی
  courseId: string;
  paymentProvider: "stripe"; // فعلاً فقط stripe، بعداً می‌تونی اضافه کنی
  amount?: number; // در Dynamoose بدون required بود، پس optional
  createdAt?: Date;
  updatedAt?: Date;
  // برای ذخیره فیلدهای اضافی (مثل متادیتای Stripe)
  [key: string]: any;
}

// اسکیمای اصلی Transaction
const TransactionSchema = new Schema<ITransaction>(
  {
    userId: {
      type: String,
      required: true,
    },
    transactionId: {
      type: String,
      required: true,
    },
    dateTime: {
      type: String,
      required: true,
    },
    courseId: {
      type: String,
      required: true,
    },
    paymentProvider: {
      type: String,
      enum: ["stripe"],
      required: true,
    },
    amount: {
      type: Number,
      // required: false → optional (مثل کد اصلی)
    },
  },
  {
    timestamps: true, // خودکار createdAt و updatedAt
    strict: false,    // معادل saveUnknown: true → اجازه ذخیره فیلدهای اضافی
  }
);

// ایندکس‌ها (مهم برای عملکرد خوب در MongoDB)

// ایندکس ترکیبی منحصر به فرد – معادل hashKey + rangeKey در DynamoDB
TransactionSchema.index({ userId: 1, transactionId: 1 }, { unique: true });

// Global Secondary Index برای جستجو بر اساس courseId
TransactionSchema.index({ courseId: 1 }, { name: "CourseTransactionsIndex" });

// ایندکس اضافی برای کوئری‌های رایج
TransactionSchema.index({ userId: 1 });
TransactionSchema.index({ paymentProvider: 1 });
TransactionSchema.index({ dateTime: -1 }); // برای مرتب‌سازی بر اساس زمان

// ایجاد مدل
const Transaction = model<ITransaction>("Transaction", TransactionSchema);

export default Transaction;