"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ProfileSettingsPage() {
  const router = useRouter();
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // 저장된 프로필 불러오기
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      try {
        const profile = JSON.parse(savedProfile);
        setNickname(profile.nickname || "");
        setEmail(profile.email || "");
      } catch {
        // 파싱 실패 시 무시
      }
    }
  }, []);

  const handleSave = async () => {
    if (!nickname.trim()) return;

    setIsLoading(true);
    try {
      // 로컬 스토리지에 저장 (실제로는 API 호출)
      const profile = {
        nickname: nickname.trim(),
        email: email.trim(),
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem("userProfile", JSON.stringify(profile));

      setIsSaved(true);
      setTimeout(() => {
        setIsSaved(false);
      }, 2000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="프로필 설정" showBack />

      <div className="flex-1 px-4 py-6">
        {/* 프로필 아바타 */}
        <div className="mb-6 flex flex-col items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-primary)] text-3xl text-white">
            {nickname ? nickname.charAt(0).toUpperCase() : "?"}
          </div>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            첫 글자가 프로필 아이콘으로 표시됩니다
          </p>
        </div>

        {/* 닉네임 입력 */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]">
            닉네임 (이름) *
          </label>
          <Input
            placeholder="예: 홍길동, 엄마, 아빠"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={20}
          />
          <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">
            가족에게 표시되는 이름이에요
          </p>
        </div>

        {/* 이메일 (읽기 전용 또는 표시용) */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]">
            이메일
          </label>
          <Input
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-[var(--color-divider)]"
          />
          <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">
            로그인에 사용되는 이메일이에요
          </p>
        </div>

        {/* 저장 완료 메시지 */}
        {isSaved && (
          <Card className="mb-4 border-green-200 bg-green-50">
            <CardContent className="flex items-center gap-2 p-3">
              <svg
                className="h-5 w-5 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="text-sm text-green-800">
                프로필이 저장되었습니다
              </span>
            </CardContent>
          </Card>
        )}

        {/* 안내 */}
        <Card className="border-dashed bg-[var(--color-divider)]/50">
          <CardContent className="p-4">
            <h4 className="mb-2 font-medium text-[var(--color-text-primary)]">
              프로필 정보 안내
            </h4>
            <ul className="space-y-1 text-xs text-[var(--color-text-secondary)]">
              <li>• 닉네임은 가족 그룹에서 표시되는 이름이에요</li>
              <li>• 개인 건강 정보나 병명은 저장하지 않아요</li>
              <li>• 언제든지 수정할 수 있어요</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* 하단 CTA */}
      <div className="sticky bottom-20 border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4">
        <Button
          className="w-full"
          size="lg"
          disabled={!nickname.trim() || isLoading}
          onClick={handleSave}
        >
          {isLoading ? "저장 중..." : "저장하기"}
        </Button>
      </div>
    </div>
  );
}
