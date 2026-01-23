"use client";

import { use } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SafetyNotice } from "@/components/common/safety-notice";

function DrugDetailContent({ drugId }: { drugId: string }) {
  const searchParams = useSearchParams();
  const drugName = searchParams.get("name") || "약물 정보";

  // 임시 상세 데이터 (실제로는 API에서 가져옴)
  const isKorean = drugId.startsWith("kr-");
  const isFda = drugId.startsWith("fda-");

  const drug = {
    id: drugId,
    name: drugName,
    source: isKorean ? "korea" : isFda ? "fda" : "unknown",
    sourceLabel: isKorean ? "식약처 (한국)" : isFda ? "FDA (미국)" : "알 수 없음",
    country: isKorean ? "KR" : isFda ? "US" : undefined,
    genericName: "Generic Name",
    manufacturer: "제조사 정보",
    ingredients: [
      { name: "주요 성분 1", amount: "500mg" },
      { name: "주요 성분 2", amount: "100mg" },
    ],
    dosageForm: "정제",
    route: "경구",
    warnings: [
      "특정 상황에서 주의가 필요합니다",
      "다른 약물과 상호작용 가능성이 있습니다",
    ],
  };

  return (
    <>
      <div className="flex-1 px-4 py-6">
        {/* 약 이름 및 기본 정보 */}
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">
              {drug.country === "KR" ? "🇰🇷" : drug.country === "US" ? "🇺🇸" : "🌍"}
            </span>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
              {drug.name}
            </h2>
          </div>
          {drug.genericName && (
            <p className="mt-1 text-base text-[var(--color-text-secondary)]">
              {drug.genericName}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge
              variant={drug.source === "korea" ? "primary" : "default"}
            >
              {drug.sourceLabel}
            </Badge>
            {drug.dosageForm && (
              <Badge variant="default">{drug.dosageForm}</Badge>
            )}
            {drug.route && <Badge variant="default">{drug.route}</Badge>}
          </div>
        </div>

        {/* 제조사 */}
        {drug.manufacturer && (
          <Card className="mb-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  제조사
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {drug.manufacturer}
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 주요 성분 */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <h3 className="mb-3 font-semibold text-[var(--color-text-primary)]">
              주요 성분
            </h3>
            <div className="space-y-2">
              {drug.ingredients.map((ing, idx) => (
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
        {drug.warnings && drug.warnings.length > 0 && (
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="mb-3 font-semibold text-[var(--color-text-primary)]">
                주의사항
              </h3>
              <ul className="space-y-2">
                {drug.warnings.map((warning, idx) => (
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

        {/* 안전 고지 */}
        <SafetyNotice className="mb-6" />
      </div>

      {/* 하단 CTA */}
      <div className="sticky bottom-20 space-y-2 border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4">
        <Button asChild className="w-full" size="lg">
          <Link href={`/quick-check?drug=${encodeURIComponent(drug.name)}`}>
            이 약으로 비교하기
          </Link>
        </Button>
        <Button variant="secondary" asChild className="w-full">
          <Link href={`/my-meds/add?prefill=${encodeURIComponent(drug.name)}`}>
            내 약으로 등록하기
          </Link>
        </Button>
      </div>
    </>
  );
}

function LoadingState() {
  return (
    <div className="flex flex-1 items-center justify-center py-12">
      <div className="text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-divider)] border-t-[var(--color-primary)]" />
        <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
          정보를 불러오는 중...
        </p>
      </div>
    </div>
  );
}

export default function DrugDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="약물 정보" showBack />
      <Suspense fallback={<LoadingState />}>
        <DrugDetailContent drugId={id} />
      </Suspense>
    </div>
  );
}
