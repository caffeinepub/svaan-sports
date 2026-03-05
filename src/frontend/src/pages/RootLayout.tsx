import { Outlet } from "@tanstack/react-router";
import { Suspense } from "react";

export default function RootLayout() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-navy-900">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-gold-500 font-heading text-sm tracking-widest uppercase">
              Loading
            </span>
          </div>
        </div>
      }
    >
      <Outlet />
    </Suspense>
  );
}
