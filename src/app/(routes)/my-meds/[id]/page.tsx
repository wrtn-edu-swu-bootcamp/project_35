"use client";

import { use } from "react";
import Link from "next/link";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SafetyNotice } from "@/components/common/safety-notice";

// 임시 데이터
const mockMedDetail = {
  id: "1",
  name: "타이레놀 500mg",
  source: "official" as const,
  updatedAt: "2024-01-15",
  sourceName: "의약품안전나라",
  ingredients: [
    { name: "아세트아미노펜", amount: "500mg" },
  ],
  warnings: [
    "간 기능 이상 시 주의",
    "하루 4,000mg 초과 복용 금지",
    "음주 시 간 독성 위험 증가",
  ],
  isShared: true,
  sharedTo: ["엄마", "아빠"],
};

export default function MedDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  // TODO: 실제 API에서 데이터 가져오기
  const med = mockMedDetail;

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
        {/* 약 이름 및 배지 */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
            {med.name}
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {med.source === "official" ? (
              <Badge variant="default" dot>
                공개 데이터 기반
              </Badge>
            ) : (
              <Badge variant="unknown" dot>
                사용자 입력 (검증 전)
              </Badge>
            )}
            {med.updatedAt && (
              <Badge variant="default">갱신일 {med.updatedAt}</Badge>
            )}
            {med.isShared ? (
              <Badge variant="shared" dot>
                공유됨 ({med.sharedTo?.length || 0}명)
              </Badge>
            ) : (
              <Badge variant="private" dot>
                비공개
              </Badge>
            )}
          </div>
        </div>

        {/* 주요 성분 */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <h3 className="mb-3 font-medium text-[var(--color-text-primary)]">
              주요 성분
            </h3>
            <div className="space-y-2">
              {med.ingredients.map((ing, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg bg-[var(--color-divider)] px-3 py-2"
                >
                  <span className="text-sm text-[var(--color-text-primary)]">
                    {ing.name}
                  </span>
                  {ing.amount && (
                    <span className="text-sm text-[var(--color-text-secondary)]">
                      {ing.amount}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 주의사항 */}
        {med.warnings && med.warnings.length > 0 && (
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="mb-3 font-medium text-[var(--color-text-primary)]">
                주의사항 요약
              </h3>
              <ul className="space-y-2">
                {med.warnings.map((warning, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" />
                    {warning}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* 출처 정보 */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--color-text-secondary)]">
                출처
              </span>
              <span className="text-sm text-[var(--color-text-primary)]">
                {med.sourceName || "사용자 입력"}
              </span>
            </div>
            {med.updatedAt && (
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  갱신일
                </span>
                <span className="text-sm text-[var(--color-text-primary)]">
                  {med.updatedAt}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 안전 고지 */}
        <SafetyNotice className="mb-6" />

        {/* 오류 신고 */}
        <div className="text-center">
          <Link
            href={`/report?medId=${id}`}
            className="text-sm text-[var(--color-text-tertiary)] underline"
          >
            정보 오류 신고
          </Link>
        </div>
      </div>

      {/* 하단 CTA */}
      <div className="sticky bottom-20 border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4">
        <Button variant="secondary" asChild className="w-full">
          <Link href={`/my-meds/${id}/share`}>공유 설정</Link>
        </Button>
      </div>
    </div>
  );
}
