"use client";

import { setupListeners } from "@reduxjs/toolkit/query";
import { makeStore } from "./redux";
import { Provider } from "react-redux";

// ساخت store فقط یک بار
const store = makeStore();
setupListeners(store.dispatch);

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Provider store={store}>{children}</Provider>;
}
