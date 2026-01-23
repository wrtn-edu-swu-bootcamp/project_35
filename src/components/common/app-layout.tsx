"use client";

import { BottomNav } from "./bottom-nav";
import { TopBar } from "./top-bar";

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
  showTopBar?: boolean;
  showBottomNav?: boolean;
  rightAction?: React.ReactNode;
}

export function AppLayout({
  children,
  title,
  showBack = false,
  showTopBar = true,
  showBottomNav = true,
  rightAction,
}: AppLayoutProps) {
  return (
    <div className="mx-auto min-h-dvh max-w-md bg-[var(--color-bg)]">
      {showTopBar && title && (
        <TopBar title={title} showBack={showBack} rightAction={rightAction} />
      )}
      <main className={showBottomNav ? "pb-20" : ""}>{children}</main>
      {showBottomNav && <BottomNav />}
    </div>
  );
}
