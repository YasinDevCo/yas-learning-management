"use client";
import {
  NotificationSettingsFormData,
  notificationSettingsSchema,
} from "@/lib/schemas";
import { useUpdateUserMutation } from "@/state/api";
import { useUser } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { User } from "@clerk/nextjs/server";
import { Form } from "@/components/ui/form";
import Header from "./Header";
import { CustomFormField } from "./CustomFormField";
import { Button } from "./ui/button";
function SharedNotificationSettings({
  title,
  subtitle,
}: SharedNotificationSettingsProps) {
  const { user } = useUser();
  const [updateUser] = useUpdateUserMutation();

  const currentSettings =
    (user?.publicMetadata as { settings?: UserSettings })?.settings || {};
  const methods = useForm<NotificationSettingsFormData>({
    resolver: zodResolver(notificationSettingsSchema),
    defaultValues: {
      courseNotifications: currentSettings.courseNotifications || false,
      emailAlerts: currentSettings.emailAlerts || false,
      smsAlerts: currentSettings.smsAlerts || false,
      notificationFrequency: currentSettings.notificationFrequency || "daily",
    },
  });
  const onSubmit = async (data: NotificationSettingsFormData) => {
    if (!user) return;

    const updatedUser = {
      userId: user.id,
      publicMetadata: {
        ...user.publicMetadata,
        settings: {
          ...currentSettings,
          ...data,
        },
      },
    };
    console.log("updatedUser", updatedUser);

    try {
      await updateUser(updatedUser);
    } catch (error) {
      console.error("خطلا در اپدیت تنظیمات اعلان ها", error);
    }
  };
  if (!user) return <div>لطفا وارد اکانت کاربری خود شوید.</div>;

  return (
    <div className="space-y-4">
      <Header title={title as string} subtitle={subtitle as string} />
      <Form {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className=" space-y-4">
          <div className="space-y-6">
            {/* اعلان دوره‌ها */}
            <CustomFormField
              name="courseNotifications"
              label="اعلان دوره‌ها"
              type="switch"
            />

            {/* اعلان ایمیل‌ها */}
            <CustomFormField
              name="emailAlerts"
              label="اعلان ایمیل‌ها"
              type="switch"
            />

            {/* اعلان پیامک‌ها */}
            <CustomFormField
              name="smsAlerts"
              label="اعلان پیامک‌ها"
              type="switch"
            />

            {/* فرکانس اعلان‌ها */}
            <CustomFormField
              name="notificationFrequency"
              label="دفعات دریافت اعلان"
              type="select"
              placeholder="یک گزینه انتخاب کنید"
              options={[
                { value: "immediate", label: "فوری" },
                { value: "daily", label: "روزانه" },
                { value: "weekly", label: "هفتگی" },
              ]}
              className="w-fit"
            />
          </div>
          <Button
            type="submit"
            className="!mt-8 text-gray-100 bg-primary-700 hover:bg-primary-600"
          >
            بروزرسانی تنظیمات
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default SharedNotificationSettings;
