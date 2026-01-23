"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SafetyNotice } from "@/components/common/safety-notice";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");
  const [step, setStep] = useState<"email" | "nickname" | "sent">("email");
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      // 이메일 유효성 검사
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("올바른 이메일 주소를 입력해주세요");
        return;
      }

      // 이메일 확인 후 닉네임 입력 단계로
      await new Promise((resolve) => setTimeout(resolve, 500));
      setStep("nickname");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNicknameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) return;

    setIsLoading(true);
    try {
      // 프로필 저장 (로컬 스토리지)
      const profile = {
        email: email.trim(),
        nickname: nickname.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem("userProfile", JSON.stringify(profile));

      // 매직링크 전송 시뮬레이션
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStep("sent");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteLogin = () => {
    // 로그인 완료 - 홈으로 이동
    router.push("/");
  };

  // 이메일 전송 완료 화면
  if (step === "sent") {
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
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">
                환영합니다, {nickname}님!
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

              {/* 데모용: 바로 로그인 완료 버튼 */}
              <div className="mt-6 space-y-3">
                <Button className="w-full" onClick={handleCompleteLogin}>
                  로그인 완료 (데모)
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setStep("email");
                    setEmail("");
                    setNickname("");
                  }}
                >
                  다른 이메일로 시도
                </Button>
              </div>
            </CardContent>
          </Card>

          <p className="mt-4 text-center text-xs text-[var(--color-text-tertiary)]">
            실제 서비스에서는 이메일 링크를 클릭하면 로그인됩니다
          </p>
        </div>
      </div>
    );
  }

  // 닉네임 입력 화면
  if (step === "nickname") {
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
              이름을 알려주세요
            </h1>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              가족에게 표시되는 이름이에요
            </p>
          </div>

          {/* 닉네임 입력 폼 */}
          <Card>
            <CardContent className="p-6">
              <form onSubmit={handleNicknameSubmit}>
                <div className="mb-4">
                  <label
                    htmlFor="nickname"
                    className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]"
                  >
                    닉네임 (이름)
                  </label>
                  <Input
                    id="nickname"
                    type="text"
                    placeholder="예: 홍길동, 엄마, 아빠"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    maxLength={20}
                    required
                    autoFocus
                  />
                </div>

                <div className="mb-4 rounded-lg bg-[var(--color-divider)] p-3">
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    📧 {email}
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={!nickname.trim() || isLoading}
                >
                  {isLoading ? "처리 중..." : "로그인 링크 받기"}
                </Button>
              </form>

              <button
                className="mt-4 w-full text-center text-sm text-[var(--color-text-tertiary)] underline"
                onClick={() => setStep("email")}
              >
                이메일 다시 입력
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // 이메일 입력 화면 (기본)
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
            약속
          </h1>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            이메일로 간편하게 로그인하세요
          </p>
        </div>

        {/* 로그인 폼 */}
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleEmailSubmit}>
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
                  autoFocus
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={!email || isLoading}
              >
                {isLoading ? "확인 중..." : "계속하기"}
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
