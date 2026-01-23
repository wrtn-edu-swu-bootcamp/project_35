"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function JoinFamilyPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setIsLoading(true);
    setError("");

    try {
      // TODO: API 호출
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 성공 시 가족 페이지로 이동
      router.push("/family");
    } catch {
      setError("유효하지 않거나 만료된 초대 코드예요");
    } finally {
      setIsLoading(false);
    }
  };

  // 코드 포맷팅 (XXXX-XXXX)
  const handleCodeChange = (value: string) => {
    const cleaned = value.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    if (cleaned.length <= 4) {
      setCode(cleaned);
    } else {
      setCode(`${cleaned.slice(0, 4)}-${cleaned.slice(4, 8)}`);
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="초대 코드 입력" showBack />

      <div className="flex-1 px-4 py-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
            초대 코드로 참여하기
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            가족에게 받은 초대 코드를 입력하세요
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <Input
              placeholder="XXXX-XXXX"
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              className="text-center text-2xl font-bold tracking-wider"
              maxLength={9}
            />
          </div>

          {error && (
            <p className="mb-4 text-center text-sm text-red-500">{error}</p>
          )}

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={code.length < 9 || isLoading}
          >
            {isLoading ? "확인 중..." : "참여하기"}
          </Button>
        </form>

        <Card className="mt-6 border-dashed bg-[var(--color-divider)]/50">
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
                초대 코드는 24시간 동안 유효해요.
                만료된 경우 가족에게 새 코드를 요청하세요.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
