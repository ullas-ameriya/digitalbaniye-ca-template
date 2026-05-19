import type { PropsWithChildren } from "react";

export function MainLayout({
  children,
}: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-white">
      {children}
    </div>
  );
}