import Stripe from "stripe";
import dotenv from "dotenv";
import { Request, Response } from "express";
import Course, { ICourse } from "../models/courseModel";
import Transaction from "../models/transactionModel";
import UserCourseProgress from "../models/userCourseProgressModel";

dotenv.config();

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error(
    "STRIPE_SECRET_KEY is required but was not found in env variables",
  );
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createStripePaymentIntent = async (
  req: Request,
  res: Response,
): Promise<void> => {
  let { amount } = req.body;

  if (!amount || amount <= 0) {
    amount = 50;
  }

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: "never",
      },
    });
    console.log("paymentIntent ------->", paymentIntent);

    //TODO: :clientSecret check !
    res.status(200).json({
      message: "Payment intent created successfully",
      data: {
        clientSecret: paymentIntent.client_secret,
      },
    });
  } catch (error: any) {
    console.error("❌ Stripe error:", error);
    res.status(500).json({
      message: "Error creating stripe payment intent",
      error: error.message,
    });
  }
};

export const createTransaction = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { userId, courseId, transactionId, amount, paymentProvider } = req.body;

  try {
    // 1. get course info
    const course = (await Course.findOne({
      courseId,
    }).lean<ICourse>()) as ICourse | null;

    if (!course) {
      res.status(404).json({ message: "Course not found" });
      return;
    }

    const sections = course.sections || [];

    // 2. create transaction record
    const newTransaction = new Transaction({
      dateTime: new Date().toISOString(),
      userId,
      courseId,
      transactionId,
      amount: amount / 100, // ذخیره به دلار (نه سنت)
      paymentProvider,
    });
    await newTransaction.save();

    // 3. create initial course progress
    const initialProgress = new UserCourseProgress({
      userId,
      courseId,
      enrollmentDate: new Date().toISOString(),
      overallProgress: 0,
      sections: sections.map((section: any) => ({
        sectionId: section.sectionId,
        chapters: (section.chapters || []).map((chapter: any) => ({
          chapterId: chapter.chapterId,
          completed: false,
        })),
      })),
      lastAccessedTimestamp: new Date().toISOString(),
    });
    await initialProgress.save();

    // 4. add enrollment to relevant course
    await Course.updateOne(
      { courseId },
      {
        $addToSet: {
          enrollments: { userId },
        },
      },
    );

    res.json({
      message: "Purchased Course successfully",
      data: {
        transaction: newTransaction,
        courseProgress: initialProgress,
      },
    });
  } catch (error) {
    console.error("❌ Transaction error:", error);
    res
      .status(500)
      .json({ message: "Error creating transaction and enrollment", error });
  }
};

export const listTransactions = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { userId } = req.query;

  try {
    const transactions = await Transaction.find({ userId }).lean();

    console.log("Transactions retrieved:", transactions);

    res.status(200).json({
      message: "Transactions retrieved successfully",
      data: transactions,
    });
  } catch (error: any) {
    console.error("❌ Stripe error:", error);
    res.status(500).json({
      message: "Error retrieving transactions",
      error: error.message,
    });
  }
};
