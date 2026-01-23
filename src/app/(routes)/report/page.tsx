"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type ReportCategory = "bug" | "data-error" | "suggestion" | "other";

const categories: { value: ReportCategory; label: string; emoji: string }[] = [
  { value: "bug", label: "버그/오류 신고", emoji: "🐛" },
  { value: "data-error", label: "약물 정보 오류", emoji: "💊" },
  { value: "suggestion", label: "개선 제안", emoji: "💡" },
  { value: "other", label: "기타 문의", emoji: "💬" },
];

export default function ReportPage() {
  const router = useRouter();
  const [category, setCategory] = useState<ReportCategory | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // 프로필에서 이메일 가져오기
  useEffect(() => {
    const profile = localStorage.getItem("userProfile");
    if (profile) {
      try {
        const { email: savedEmail } = JSON.parse(profile);
        setEmail(savedEmail || "");
      } catch {
        // 무시
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !title.trim() || !description.trim()) return;

    setIsSubmitting(true);
    try {
      // 로컬 스토리지에 신고 내역 저장 (실제로는 API 호출)
      const reports = JSON.parse(localStorage.getItem("reports") || "[]");
      const newReport = {
        id: Date.now().toString(),
        category,
        title: title.trim(),
        description: description.trim(),
        email: email.trim(),
        createdAt: new Date().toISOString(),
        status: "submitted",
      };
      reports.push(newReport);
      localStorage.setItem("reports", JSON.stringify(reports));

      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSuccess(true);

      // 2초 후 홈으로 이동
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex min-h-[calc(100dvh-80px)] flex-col items-center justify-center px-4">
        <Card className="w-full max-w-sm">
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
            <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
              접수되었습니다
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              소중한 의견 감사합니다.
              <br />
              빠른 시일 내에 확인하겠습니다.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="문의/신고" showBack />

      <div className="flex-1 px-4 py-6">
        <form onSubmit={handleSubmit}>
          {/* 카테고리 선택 */}
          <div className="mb-6">
            <label className="mb-3 block text-sm font-medium text-[var(--color-text-primary)]">
              문의 유형 *
            </label>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                    category === cat.value
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)]"
                      : "border-[var(--color-border)] bg-white hover:bg-[var(--color-divider)]"
                  }`}
                >
                  <span className="text-2xl">{cat.emoji}</span>
                  <span className="text-xs font-medium text-[var(--color-text-primary)]">
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 제목 */}
          <div className="mb-4">
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]"
            >
              제목 *
            </label>
            <Input
              id="title"
              placeholder="간단히 요약해주세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
            />
          </div>

          {/* 상세 설명 */}
          <div className="mb-4">
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]"
            >
              상세 설명 *
            </label>
            <textarea
              id="description"
              className="flex min-h-[120px] w-full rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-0"
              placeholder="자세히 설명해주시면 더 빠르게 도와드릴 수 있어요"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={1000}
              required
            />
            <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">
              {description.length} / 1000자
            </p>
          </div>

          {/* 답변 받을 이메일 */}
          <div className="mb-6">
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]"
            >
              답변 받을 이메일
            </label>
            <Input
              id="email"
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* 안내 */}
          <Card className="mb-6 border-dashed bg-[var(--color-divider)]/50">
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
                <div className="text-xs text-[var(--color-text-secondary)]">
                  <p className="mb-2">• 답변까지 평균 1-2 영업일 소요됩니다</p>
                  <p className="mb-2">• 약물 정보 오류는 검증 후 업데이트됩니다</p>
                  <p>• 개인 건강 상담은 의료 전문가에게 문의하세요</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 제출 버튼 */}
          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={
              !category || !title.trim() || !description.trim() || isSubmitting
            }
          >
            {isSubmitting ? "전송 중..." : "제출하기"}
          </Button>
        </form>
      </div>
    </div>
  );
}
