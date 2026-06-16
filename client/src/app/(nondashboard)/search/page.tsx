import { Suspense } from "react";
import SearchContent from "./SearchContent";

export default function SearchPage() {
  return (
    <Suspense fallback={<div>در حال بارگذاری صفحه جستجو...</div>}>
      <SearchContent />
    </Suspense>
  );
}