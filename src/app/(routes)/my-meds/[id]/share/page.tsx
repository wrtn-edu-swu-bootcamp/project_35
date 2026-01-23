"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// 임시 데이터
const mockMed = {
  id: "1",
  name: "타이레놀 500mg",
};

const mockFamilyMembers = [
  { id: "1", nickname: "엄마", isShared: true },
  { id: "2", nickname: "아빠", isShared: true },
  { id: "3", nickname: "동생", isShared: false },
];

export default function ShareSettingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  // TODO: 실제 API에서 데이터 가져오기
  const med = mockMed;
  const [sharedMembers, setSharedMembers] = useState<string[]>(
    mockFamilyMembers.filter((m) => m.isShared).map((m) => m.id)
  );

  const toggleMember = (memberId: string) => {
    setSharedMembers((prev) =>
      prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId]
    );
  };

  const handleSave = () => {
    // TODO: API 호출
    router.back();
  };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="공유 설정" showBack />

      <div className="flex-1 px-4 py-6">
        {/* 약 정보 */}
        <div className="mb-6">
          <p className="text-sm text-[var(--color-text-secondary)]">공유할 약</p>
          <p className="mt-1 text-lg font-semibold text-[var(--color-text-primary)]">
            {med.name}
          </p>
        </div>

        {/* 공유 범위 안내 */}
        <Card className="mb-6 border-dashed">
          <CardContent className="p-4">
            <p className="text-sm text-[var(--color-text-secondary)]">
              공유 범위: <span className="font-medium">성분/주의사항만</span>
            </p>
            <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">
              병명/복용 이유는 공유되지 않아요
            </p>
          </CardContent>
        </Card>

        {/* 가족 선택 */}
        <div className="mb-6">
          <h3 className="mb-3 font-medium text-[var(--color-text-primary)]">
            공유할 가족 선택 (Opt-in)
          </h3>

          {mockFamilyMembers.length > 0 ? (
            <div className="space-y-2">
              {mockFamilyMembers.map((member) => (
                <button
                  key={member.id}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 transition-colors ${
                    sharedMembers.includes(member.id)
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)]"
                      : "border-[var(--color-border)] bg-white"
                  }`}
                  onClick={() => toggleMember(member.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-divider)] text-[var(--color-text-secondary)]">
                      {member.nickname.charAt(0)}
                    </div>
                    <span className="font-medium text-[var(--color-text-primary)]">
                      {member.nickname}
                    </span>
                  </div>
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-md border-2 transition-colors ${
                      sharedMembers.includes(member.id)
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)]"
                        : "border-[var(--color-border)]"
                    }`}
                  >
                    {sharedMembers.includes(member.id) && (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-sm text-[var(--color-text-secondary)]">
                  가족 그룹이 없어요
                </p>
                <Button variant="secondary" className="mt-3" asChild>
                  <a href="/family">가족 탭으로 이동</a>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* 안내 문구 */}
        <Card className="border-dashed bg-[var(--color-divider)]">
          <CardContent className="p-4">
            <div className="flex items-start gap-2">
              <svg
                className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-text-tertiary)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-xs text-[var(--color-text-secondary)]">
                공유되지 않은 약은 가족에게 "존재 자체"가 보이지 않아요.
                언제든 공유를 철회할 수 있어요.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 하단 CTA */}
      <div className="sticky bottom-20 border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4">
        <Button className="w-full" size="lg" onClick={handleSave}>
          저장
        </Button>
      </div>
    </div>
  );
}
