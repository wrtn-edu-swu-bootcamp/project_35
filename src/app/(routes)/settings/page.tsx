import Link from "next/link";
import { TopBar } from "@/components/common/top-bar";
import { Card, CardContent } from "@/components/ui/card";

const menuItems = [
  {
    title: "계정",
    items: [
      { label: "프로필 설정", href: "/settings/profile" },
      { label: "로그아웃", href: "/api/auth/signout" },
    ],
  },
  {
    title: "정보",
    items: [
      { label: "개인정보/약관/고지", href: "/settings/legal" },
      { label: "데이터 출처/정확도 안내", href: "/settings/data-policy" },
    ],
  },
  {
    title: "지원",
    items: [
      { label: "문의/신고", href: "/report" },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="설정/안내" showBack />

      <div className="flex-1 px-4 py-4">
        {menuItems.map((section) => (
          <div key={section.title} className="mb-6">
            <h3 className="mb-2 px-1 text-xs font-medium uppercase text-[var(--color-text-tertiary)]">
              {section.title}
            </h3>
            <Card>
              <CardContent className="p-0">
                {section.items.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-4 py-3 transition-colors hover:bg-[var(--color-divider)] ${
                      idx !== section.items.length - 1
                        ? "border-b border-[var(--color-divider)]"
                        : ""
                    }`}
                  >
                    <span className="text-sm text-[var(--color-text-primary)]">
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

        {/* 앱 정보 */}
        <div className="mt-8 text-center text-xs text-[var(--color-text-tertiary)]">
          <p>가족 약 안전 확인 v1.0.0</p>
          <p className="mt-1">
            본 서비스는 의료 조언이 아닌 참고 정보예요.
          </p>
        </div>
      </div>
    </div>
  );
}
