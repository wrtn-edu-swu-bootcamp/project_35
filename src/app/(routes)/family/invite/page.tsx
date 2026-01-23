"use client";

import { useState } from "react";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function FamilyInvitePage() {
  const [copied, setCopied] = useState(false);

  // TODO: 실제 API에서 초대 코드/링크 가져오기
  const inviteCode = "ABCD-1234";
  const inviteLink = `https://family-med.vercel.app/invite/${inviteCode}`;
  const expiresIn = "24시간";

  const handleCopyCode = () => {
    navigator.clipboard.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "가족 약 안전 확인 - 초대",
          text: `가족 약 안전 확인 앱에 초대합니다. 초대 코드: ${inviteCode}`,
          url: inviteLink,
        });
      } catch {
        // 사용자가 공유를 취소한 경우
      }
    } else {
      handleCopyLink();
    }
  };

  const handleRegenerate = () => {
    // TODO: API 호출로 코드 재발급
    alert("새로운 초대 코드가 생성되었습니다.");
  };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="가족 초대" showBack />

      <div className="flex-1 px-4 py-6">
        {/* 초대 코드 */}
        <Card className="mb-6">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-[var(--color-text-secondary)]">초대 코드</p>
            <p className="mt-2 text-3xl font-bold tracking-wider text-[var(--color-text-primary)]">
              {inviteCode}
            </p>
            <p className="mt-2 text-xs text-[var(--color-text-tertiary)]">
              유효기간: {expiresIn}
            </p>
          </CardContent>
        </Card>

        {/* 버튼들 */}
        <div className="mb-6 space-y-3">
          <Button className="w-full" onClick={handleCopyCode}>
            {copied ? "복사됨!" : "코드 복사"}
          </Button>
          <Button variant="secondary" className="w-full" onClick={handleShare}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            링크 공유
          </Button>
        </div>

        {/* 재발급 */}
        <div className="mb-6 border-t border-[var(--color-border)] pt-6">
          <button
            className="flex w-full items-center justify-between rounded-xl border border-dashed border-[var(--color-border)] p-4 text-left transition-colors hover:bg-[var(--color-divider)]"
            onClick={handleRegenerate}
          >
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">
                코드 재발급
              </p>
              <p className="mt-0.5 text-xs text-[var(--color-text-tertiary)]">
                기존 코드는 즉시 만료됩니다
              </p>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[var(--color-text-tertiary)]"
            >
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
          </button>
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
                초대는 동의 기반이며, 언제든 그룹에서 나갈 수 있어요.
                공유된 약 정보만 볼 수 있고, 병명/진단 정보는 공유되지 않아요.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
