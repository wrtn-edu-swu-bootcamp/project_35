"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<{ nickname: string; email: string } | null>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // 프로필 정보 불러오기
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch {
        // 파싱 실패 시 무시
      }
    }
  }, []);

  const handleLogout = () => {
    // 로컬 스토리지 클리어
    localStorage.removeItem("userProfile");
    // 홈으로 이동
    router.push("/");
  };

  const menuItems = [
    {
      title: "계정",
      items: [
        { label: "프로필 설정", href: "/settings/profile", icon: "👤" },
      ],
    },
    {
      title: "정보",
      items: [
        { label: "개인정보/약관/고지", href: "/settings/legal", icon: "📋" },
        { label: "데이터 출처/정확도 안내", href: "/settings/data-policy", icon: "📊" },
      ],
    },
    {
      title: "지원",
      items: [
        { label: "문의/신고", href: "/report", icon: "💬" },
      ],
    },
  ];

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="설정/안내" showBack />

      <div className="flex-1 px-4 py-4">
        {/* 프로필 카드 */}
        <Link href="/settings/profile">
          <Card className="mb-6 transition-all hover:shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)] text-2xl text-white">
                  {profile?.nickname ? profile.nickname.charAt(0).toUpperCase() : "?"}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[var(--color-text-primary)]">
                    {profile?.nickname || "프로필을 설정해주세요"}
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {profile?.email || "이름을 입력하면 가족에게 표시됩니다"}
                  </p>
                </div>
                <svg
                  className="h-5 w-5 text-[var(--color-text-tertiary)]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* 메뉴 섹션들 */}
        {menuItems.map((section) => (
          <div key={section.title} className="mb-6">
            <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              {section.title}
            </h3>
            <Card>
              <CardContent className="p-0">
                {section.items.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--color-divider)] ${
                      idx !== section.items.length - 1
                        ? "border-b border-[var(--color-divider)]"
                        : ""
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="flex-1 text-sm text-[var(--color-text-primary)]">
                      {item.label}
                    </span>
                    <svg
                      className="h-4 w-4 text-[var(--color-text-tertiary)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        ))}

        {/* 로그인/로그아웃 */}
        <div className="mb-6">
          <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
            로그인
          </h3>
          {profile ? (
            <Button
              variant="outline"
              className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600"
              onClick={() => setShowLogoutConfirm(true)}
            >
              <svg
                className="mr-2 h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              로그아웃
            </Button>
          ) : (
            <Button asChild className="w-full">
              <Link href="/auth/login">
                <svg
                  className="mr-2 h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                  />
                </svg>
                로그인
              </Link>
            </Button>
          )}
        </div>

        {/* 앱 정보 */}
        <div className="mt-8 text-center text-xs text-[var(--color-text-tertiary)]">
          <p>약속 (가족 약 안전 확인) v1.0.0</p>
          <p className="mt-1">
            본 서비스는 의료 조언이 아닌 참고 정보예요.
          </p>
        </div>
      </div>

      {/* 로그아웃 확인 모달 */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-sm">
            <CardContent className="p-6">
              <h3 className="mb-2 text-lg font-semibold text-[var(--color-text-primary)]">
                로그아웃 하시겠어요?
              </h3>
              <p className="mb-6 text-sm text-[var(--color-text-secondary)]">
                로그아웃하면 저장된 프로필 정보가 삭제됩니다.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowLogoutConfirm(false)}
                >
                  취소
                </Button>
                <Button
                  variant="default"
                  className="flex-1 bg-red-500 hover:bg-red-600"
                  onClick={handleLogout}
                >
                  로그아웃
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
