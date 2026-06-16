import SharedNotificationSettings from "@/components/SharedNotificationSettings";
import React from "react";

const UserSettings = () => {
  return (
    <div className="w-3/5">
      <SharedNotificationSettings
        title="تنظیمات دانشجور"
        subtitle="اعلان‌ها را به سلیقه‌ی خود شخصی‌سازی کنید"
      />
    </div>
  );
};

export default UserSettings;
