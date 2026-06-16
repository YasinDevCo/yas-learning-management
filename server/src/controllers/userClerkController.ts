import { Request, Response } from "express";
import { clerkClient } from "../index";

export const updateUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { userId } = req.params;
  const userData = req.body;

  try {
    const user = await clerkClient.users.updateUserMetadata(userId as string, {
      publicMetadata: {
        userType: userData.publicMetadata.userType,
        settings: userData.publicMetadata.settings,
      },
    });

    res.status(200).json({ message: "اپدیت کاربر انجام شد", data: user });
  } catch (error: any) {
    res.status(500).json({
      message: "خطا در اپدیت کاربر",
      error: error.message,
    });
  }
};
