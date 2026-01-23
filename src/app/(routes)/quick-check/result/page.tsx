"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SafetyNotice } from "@/components/common/safety-notice";

type ResultState = "warning" | "ok" | "unknown";

interface ResultData {
  state: ResultState;
  drugName: string;
  duplicateIngredients: string[];
  interactionHits: {
    severity: string;
    ingredients: string[];
    note: string;
  }[];
  comparedMeds: string[];
}

// 상태별 배지 설정
const stateConfig = {
  warning: {
    label: "주의 필요",
    variant: "warning" as const,
    description: "중복/병용주의 근거가 발견되었어요",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  ok: {
    label: "현재 정보로 큰 이슈 없음",
    variant: "success" as const,
    description: "확인 가능한 범위에서 중복/금기 근거를 찾지 못했어요",
    icon: (
      <svg
        width="24"
        height="24"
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
    ),
  },
  unknown: {
    label: "확인불가",
    variant: "unknown" as const,
    description: "데이터 미포함/사용자 입력으로 확인이 어려워요",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
};

function ResultContent() {
  const searchParams = useSearchParams();
  const drugName = searchParams.get("drug") || "알 수 없는 약";
  const source = searchParams.get("source") || "unknown";
  const [showMedsList, setShowMedsList] = useState(false);
  const [result, setResult] = useState<ResultData | null>(null);

  // 비교 분석 실행
  useEffect(() => {
    try {
      const savedMeds = localStorage.getItem("myMeds");
      const myMeds = savedMeds ? JSON.parse(savedMeds) : [];
      const comparedMedNames = myMeds.map((m: any) => m.name);

      // 간단한 분석 로직
      let state: ResultState = "ok";
      const duplicateIngredients: string[] = [];
      const interactionHits: ResultData["interactionHits"] = [];

      // 사용자 입력인 경우 확인불가
      if (source === "user") {
        state = "unknown";
      } else {
        // 약 이름으로 간단히 중복 체크 (실제로는 성분 기반 비교)
        const inputNameLower = drugName.toLowerCase();
        
        for (const med of myMeds) {
          // 같은 이름의 약이 이미 있는지 체크
          if (med.name.toLowerCase().includes(inputNameLower) || 
              inputNameLower.includes(med.name.toLowerCase())) {
            state = "warning";
            duplicateIngredients.push(med.name);
          }

          // 아세트아미노펜 관련 중복 체크
          const hasAcetaminophen = (name: string) => 
            name.includes("타이레놀") || 
            name.includes("판콜") || 
            name.includes("아세트아미노펜") ||
            name.toLowerCase().includes("tylenol") ||
            name.toLowerCase().includes("acetaminophen");

          if (hasAcetaminophen(drugName) && myMeds.some((m: any) => hasAcetaminophen(m.name))) {
            state = "warning";
            if (!duplicateIngredients.includes("아세트아미노펜")) {
              duplicateIngredients.push("아세트아미노펜");
            }
          }
        }

        // 일부 상호작용 예시
        if (drugName.includes("이부프로펜") && myMeds.some((m: any) => m.name.includes("아스피린"))) {
          state = "warning";
          interactionHits.push({
            severity: "주의",
            ingredients: ["이부프로펜", "아스피린"],
            note: "위장 출혈 위험이 증가할 수 있어요",
          });
        }
      }

      setResult({
        state,
        drugName,
        duplicateIngredients,
        interactionHits,
        comparedMeds: comparedMedNames,
      });
    } catch (error) {
      console.error("Failed to analyze:", error);
      setResult({
        state: "unknown",
        drugName,
        duplicateIngredients: [],
        interactionHits: [],
        comparedMeds: [],
      });
    }
  }, [drugName, source]);

  if (!result) {
    return (
      <div className="flex flex-1 items-center justify-center py-12">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-divider)] border-t-[var(--color-primary)]" />
          <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
            비교 분석 중...
          </p>
        </div>
      </div>
    );
  }

  const config = stateConfig[result.state];

  // 약사에게 질문하기 템플릿
  const pharmacistQuestion =
    result.comparedMeds.length > 0
      ? `현재 ${result.comparedMeds.slice(0, 3).join(", ")} 약을 복용 중인데, ${drugName}과 같이 복용해도 되는지 확인 부탁드려요.${
          result.duplicateIngredients.length > 0
            ? ` 겹칠 수 있는 성분이 ${result.duplicateIngredients.join(", ")}인데, 중복 복용 위험이 있나요?`
            : ""
        }`
      : `${drugName} 복용해도 되는지 확인 부탁드려요.`;

  const handleCopyQuestion = () => {
    navigator.clipboard.writeText(pharmacistQuestion);
    alert("복사되었습니다!");
  };

  return (
    <>
      <div className="flex-1 px-4 py-6">
        {/* 결과 상태 카드 */}
        <Card className="mb-6">
          <CardContent className="p-6 text-center">
            <div
              className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                result.state === "warning"
                  ? "bg-amber-50 text-amber-500"
                  : result.state === "ok"
                  ? "bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {config.icon}
            </div>
            <Badge variant={config.variant} className="mb-2">
              {config.label}
            </Badge>
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
              {drugName}
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              {config.description}
            </p>
            {result.state === "ok" && (
              <p className="mt-2 text-xs text-[var(--color-text-tertiary)]">
                단, 개인 상태에 따라 달라질 수 있어요
              </p>
            )}
          </CardContent>
        </Card>

        {/* 중복 성분 카드 */}
        {result.duplicateIngredients.length > 0 && (
          <Card className="mb-4">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-500">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-[var(--color-text-primary)]">
                    중복 성분 가능성
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    겹치는 성분: {result.duplicateIngredients.join(", ")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 병용 주의 카드 */}
        {result.interactionHits.length > 0 && (
          <Card className="mb-4">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-500">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-[var(--color-text-primary)]">
                    병용 주의 가능성
                  </h3>
                  {result.interactionHits.map((hit, idx) => (
                    <div key={idx} className="mt-2">
                      <Badge variant="warning" className="mb-1">
                        {hit.severity}
                      </Badge>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        {hit.ingredients.join(" + ")}
                      </p>
                      <p className="text-xs text-[var(--color-text-tertiary)]">
                        {hit.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 확인불가 안내 */}
        {result.state === "unknown" && (
          <Card className="mb-4 border-dashed">
            <CardContent className="p-4">
              <p className="text-sm text-[var(--color-text-secondary)]">
                제품명/성분표를 약사에게 보여주고 병용 가능 여부를 확인하세요.
              </p>
            </CardContent>
          </Card>
        )}

        {/* 비교 대상이 없는 경우 안내 */}
        {result.comparedMeds.length === 0 && (
          <Card className="mb-4 border-dashed bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-2">
                <svg
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600"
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
                <div className="text-sm text-blue-800">
                  <p className="mb-2 font-medium">비교할 약이 없어요</p>
                  <p className="text-xs">
                    "내 약" 메뉴에서 복용 중인 약을 등록하면 더 정확한 비교가 가능해요
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 비교에 사용된 약 목록 */}
        {result.comparedMeds.length > 0 && (
          <div className="mb-6">
            <button
              className="flex w-full items-center justify-between py-2 text-sm text-[var(--color-text-secondary)]"
              onClick={() => setShowMedsList(!showMedsList)}
            >
              <span>비교에 사용된 약 ({result.comparedMeds.length}개)</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform ${showMedsList ? "rotate-180" : ""}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {showMedsList && (
              <div className="mt-2 space-y-1">
                {result.comparedMeds.map((med, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg bg-[var(--color-divider)] px-3 py-2 text-sm text-[var(--color-text-secondary)]"
                  >
                    {med}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 안전 고지 */}
        <SafetyNotice className="mb-6" />
      </div>

      {/* 하단 CTA */}
      <div className="sticky bottom-20 space-y-2 border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4">
        <Button className="w-full" size="lg" onClick={handleCopyQuestion}>
          약사에게 질문하기 (문구 복사)
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" asChild className="w-full">
            <Link href="/quick-check">다른 약 비교</Link>
          </Button>
          <Button variant="secondary" asChild className="w-full">
            <Link href="/my-meds/add">내 약 등록</Link>
          </Button>
        </div>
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
          결과를 불러오는 중...
        </p>
      </div>
    </div>
  );
}

export default function QuickCheckResultPage() {
  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="비교 결과" showBack />
      <Suspense fallback={<LoadingState />}>
        <ResultContent />
      </Suspense>
    </div>
  );
}
