"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SafetyNotice } from "@/components/common/safety-notice";

interface MyMed {
  id: string;
  name: string;
  genericName: string;
  ingredients: string[];
  source: "korea" | "fda" | "user";
  sourceLabel: string;
  country?: string;
  manufacturer?: string;
  dosageForm?: string;
  isShared: boolean;
  sharedCount: number;
  createdAt: string;
  updatedAt?: string;
}

function getCountryFlag(country?: string) {
  switch (country) {
    case "US":
      return "🇺🇸";
    case "KR":
      return "🇰🇷";
    default:
      return "💊";
  }
}

export default function MedDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [med, setMed] = useState<MyMed | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 로컬 스토리지에서 약 정보 불러오기
  useEffect(() => {
    try {
      const savedMeds = localStorage.getItem("myMeds");
      if (savedMeds) {
        const meds: MyMed[] = JSON.parse(savedMeds);
        const foundMed = meds.find((m) => m.id === id);
        if (foundMed) {
          setMed(foundMed);
        }
      }
    } catch (error) {
      console.error("Failed to load med:", error);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  const handleDelete = () => {
    if (confirm("이 약을 삭제하시겠어요?")) {
      try {
        const savedMeds = localStorage.getItem("myMeds");
        if (savedMeds) {
          const meds: MyMed[] = JSON.parse(savedMeds);
          const updatedMeds = meds.filter((m) => m.id !== id);
          localStorage.setItem("myMeds", JSON.stringify(updatedMeds));
        }
        router.push("/my-meds");
      } catch (error) {
        console.error("Failed to delete med:", error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[calc(100dvh-80px)] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-divider)] border-t-[var(--color-primary)]" />
      </div>
    );
  }

  if (!med) {
    return (
      <div className="flex min-h-[calc(100dvh-80px)] flex-col">
        <TopBar title="약 상세" showBack />
        <div className="flex flex-1 items-center justify-center px-4 text-center">
          <div>
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
              약을 찾을 수 없어요
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              삭제되었거나 존재하지 않는 약입니다
            </p>
            <Button asChild className="mt-4">
              <Link href="/my-meds">내 약 목록으로</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar
        title="약 상세"
        showBack
        rightAction={
          <Link
            href={`/my-meds/${id}/share`}
            className="flex h-10 items-center rounded-xl px-3 text-sm font-medium text-[var(--color-primary)] hover:bg-[var(--color-divider)]"
          >
            공유 설정
          </Link>
        }
      />

      <div className="flex-1 px-4 py-6">
        {/* 약 헤더 */}
        <div className="mb-6">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-3xl">{getCountryFlag(med.country)}</span>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
              {med.name}
            </h2>
          </div>
          {med.genericName && (
            <p className="text-base text-[var(--color-text-secondary)]">
              {med.genericName}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge
              variant={
                med.source === "korea"
                  ? "primary"
                  : med.source === "user"
                  ? "unknown"
                  : "default"
              }
              dot
            >
              {med.sourceLabel}
            </Badge>
            {med.dosageForm && (
              <Badge variant="default">{med.dosageForm}</Badge>
            )}
            {med.isShared ? (
              <Badge variant="shared" dot>
                공유됨 ({med.sharedCount}명)
              </Badge>
            ) : (
              <Badge variant="private" dot>
                비공개
              </Badge>
            )}
          </div>
        </div>

        {/* 제조사 */}
        {med.manufacturer && (
          <Card className="mb-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  제조사
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {med.manufacturer}
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 주요 성분 */}
        {med.ingredients.length > 0 && (
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="mb-3 font-semibold text-[var(--color-text-primary)]">
                주요 성분
              </h3>
              <div className="space-y-2">
                {med.ingredients.map((ing, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg bg-[var(--color-divider)] px-3 py-2"
                  >
                    <span className="text-sm text-[var(--color-text-primary)]">
                      {ing}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* 등록 정보 */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--color-text-secondary)]">
                출처
              </span>
              <span className="text-sm text-[var(--color-text-primary)]">
                {med.sourceLabel}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-[var(--color-text-secondary)]">
                등록일
              </span>
              <span className="text-sm text-[var(--color-text-primary)]">
                {new Date(med.createdAt).toLocaleDateString("ko-KR")}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* 안전 고지 */}
        <SafetyNotice className="mb-6" />

        {/* 오류 신고 */}
        <div className="mb-6 text-center">
          <Link
            href={`/report?medId=${id}&medName=${encodeURIComponent(med.name)}`}
            className="text-sm text-[var(--color-text-tertiary)] underline"
          >
            정보 오류 신고
          </Link>
        </div>

        {/* 삭제 버튼 */}
        <Button
          variant="outline"
          className="w-full text-red-500 hover:bg-red-50 hover:text-red-600"
          onClick={handleDelete}
        >
          이 약 삭제하기
        </Button>
      </div>

      {/* 하단 CTA */}
      <div className="sticky bottom-20 border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4">
        <Button asChild className="w-full" size="lg">
          <Link href={`/my-meds/${id}/share`}>공유 설정</Link>
        </Button>
      </div>
    </div>
  );
}
