"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyMedsIllustration } from "@/components/icons/pharmacy-icons";

type FilterType = "all" | "shared" | "private" | "unknown";

const filters: { value: FilterType; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "shared", label: "공유됨" },
  { value: "private", label: "비공개" },
  { value: "unknown", label: "확인불가" },
];

// 임시 데이터
const mockMeds = [
  {
    id: "1",
    name: "타이레놀 500mg",
    genericName: "아세트아미노펜",
    ingredients: ["아세트아미노펜"],
    source: "korea" as const,
    sourceLabel: "식약처 (한국)",
    country: "KR",
    updatedAt: "2024-01-15",
    isShared: true,
    sharedCount: 2,
  },
  {
    id: "2",
    name: "판콜에이 내복액",
    genericName: "복합감기약",
    ingredients: ["아세트아미노펜", "클로르페니라민", "슈도에페드린"],
    source: "korea" as const,
    sourceLabel: "식약처 (한국)",
    country: "KR",
    updatedAt: "2024-01-10",
    isShared: false,
    sharedCount: 0,
  },
  {
    id: "3",
    name: "해외 직구 영양제",
    genericName: "",
    ingredients: [],
    source: "user" as const,
    sourceLabel: "직접 입력",
    country: undefined,
    isShared: false,
    sharedCount: 0,
  },
];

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

export default function MyMedsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  // TODO: 실제 데이터 연동
  const meds = mockMeds;

  const filteredMeds = meds.filter((med) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "shared") return med.isShared;
    if (activeFilter === "private") return !med.isShared && med.source !== "user";
    if (activeFilter === "unknown") return med.source === "user";
    return true;
  });

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col bg-[var(--color-bg)]">
      <TopBar
        title="내 약"
        rightAction={
          <Link
            href="/my-meds/add"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--color-primary)] hover:bg-[var(--color-divider)]"
          >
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
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </Link>
        }
      />

      <div className="flex-1 px-4 py-4">
        {/* 등록된 약 수 + CTA */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-[var(--color-text-secondary)]">
            등록된 약 <span className="font-semibold text-[var(--color-primary)]">{meds.length}</span>개
          </p>
          <Button asChild size="sm">
            <Link href="/my-meds/add">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="mr-1"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              약 등록
            </Link>
          </Button>
        </div>

        {/* 필터 */}
        <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter.value
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-white text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:bg-[var(--color-divider)]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* 약 목록 */}
        {filteredMeds.length > 0 ? (
          <div className="space-y-3">
            {filteredMeds.map((med) => (
              <Link key={med.id} href={`/my-meds/${med.id}`}>
                <Card className="transition-all hover:shadow-md">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {/* 아이콘 */}
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-2xl">
                        {getCountryFlag(med.country)}
                      </div>

                      {/* 정보 */}
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-semibold text-[var(--color-text-primary)]">
                          {med.name}
                        </h3>
                        {med.genericName && (
                          <p className="truncate text-sm text-[var(--color-text-secondary)]">
                            {med.genericName}
                          </p>
                        )}
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <Badge
                            variant={med.source === "korea" ? "primary" : med.source === "user" ? "unknown" : "default"}
                          >
                            {med.sourceLabel}
                          </Badge>
                          {med.isShared ? (
                            <Badge variant="shared" dot>
                              공유됨 ({med.sharedCount})
                            </Badge>
                          ) : (
                            <Badge variant="private" dot>
                              비공개
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* 화살표 */}
                      <svg
                        className="mt-1 h-5 w-5 flex-shrink-0 text-[var(--color-text-tertiary)]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <EmptyMedsIllustration className="mx-auto mb-4 h-24 w-24" />
            <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
              {activeFilter === "all" ? "등록된 약이 없어요" : "해당하는 약이 없어요"}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              약을 등록하면 대신 약 사주기에서 비교할 수 있어요
            </p>
            {activeFilter === "all" && (
              <Button asChild className="mt-4">
                <Link href="/my-meds/add">약 등록하기</Link>
              </Button>
            )}
          </div>
        )}

        {/* 안내 문구 */}
        {filteredMeds.length > 0 && (
          <p className="mt-6 text-center text-xs text-[var(--color-text-tertiary)]">
            병명/진단/복용 이유는 저장하지 않아요
          </p>
        )}
      </div>
    </div>
  );
}
