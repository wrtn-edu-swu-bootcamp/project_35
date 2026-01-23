"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SafetyNotice } from "@/components/common/safety-notice";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      // TODO: next-auth signIn 호출
      // await signIn("email", { email, redirect: false });
      await new Promise((resolve) => setTimeout(resolve, 1000)); // 임시
      setIsSent(true);
    } catch (error) {
      alert("오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSent) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">
                이메일을 확인하세요
              </h1>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                <span className="font-medium text-[var(--color-text-primary)]">
                  {email}
                </span>
                로 로그인 링크를 보냈어요.
              </p>
              <p className="mt-4 text-xs text-[var(--color-text-tertiary)]">
                이메일이 도착하지 않았나요? 스팸함을 확인하거나 다시 시도하세요.
              </p>
              <Button
                variant="outline"
                className="mt-4 w-full"
                onClick={() => {
                  setIsSent(false);
                  setEmail("");
                }}
              >
                다른 이메일로 시도
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* 로고/타이틀 */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.5 20.5L3.5 13.5C2.17157 12.1716 2.17157 10.0284 3.5 8.7C4.82843 7.37157 6.97157 7.37157 8.3 8.7L9 9.4" />
              <path d="M13.5 3.5L20.5 10.5C21.8284 11.8284 21.8284 13.9716 20.5 15.3C19.1716 16.6284 17.0284 16.6284 15.7 15.3L15 14.6" />
              <line x1="9" y1="15" x2="15" y2="9" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            가족 약 안전 확인
          </h1>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            이메일로 간편하게 로그인하세요
          </p>
        </div>

        {/* 로그인 폼 */}
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]"
                >
                  이메일
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={!email || isLoading}
              >
                {isLoading ? "전송 중..." : "매직링크 전송"}
              </Button>
            </form>

            <p className="mt-4 text-center text-xs text-[var(--color-text-tertiary)]">
              비밀번호 없이 이메일로 로그인 링크가 전송됩니다
            </p>
          </CardContent>
        </Card>

        {/* 비로그인 사용 안내 */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm text-[var(--color-text-secondary)] underline"
          >
            로그인 없이 둘러보기
          </Link>
        </div>

        {/* 안전 고지 */}
        <SafetyNotice variant="compact" className="mt-8 text-center" />
      </div>
    </div>
  );
}
