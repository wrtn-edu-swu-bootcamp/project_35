"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { MedCard } from "@/components/common/med-card";
import { EmptyState } from "@/components/common/empty-state";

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
    ingredients: ["아세트아미노펜"],
    source: "official" as const,
    updatedAt: "2024-01-15",
    isShared: true,
  },
  {
    id: "2",
    name: "판콜에이 내복액",
    ingredients: ["아세트아미노펜", "클로르페니라민", "슈도에페드린"],
    source: "official" as const,
    updatedAt: "2024-01-10",
    isShared: false,
  },
  {
    id: "3",
    name: "해외 직구 영양제",
    ingredients: [],
    source: "user" as const,
    isShared: false,
  },
];

export default function MyMedsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  // TODO: 실제 데이터 연동
  const meds = mockMeds;

  const filteredMeds = meds.filter((med) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "shared") return med.isShared;
    if (activeFilter === "private") return !med.isShared;
    if (activeFilter === "unknown") return med.source === "user";
    return true;
  });

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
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
        {/* CTA 버튼 */}
        <Button asChild className="mb-4 w-full">
          <Link href="/my-meds/add">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            약 등록
          </Link>
        </Button>

        {/* 필터 */}
        <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter.value
                  ? "bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
                  : "bg-white text-[var(--color-text-secondary)] border border-[var(--color-border)]"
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
              <MedCard
                key={med.id}
                id={med.id}
                name={med.name}
                ingredients={med.ingredients}
                source={med.source}
                updatedAt={med.updatedAt}
                isShared={med.isShared}
                href={`/my-meds/${med.id}`}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10.5 20.5L3.5 13.5C2.17157 12.1716 2.17157 10.0284 3.5 8.7C4.82843 7.37157 6.97157 7.37157 8.3 8.7L9 9.4" />
                <path d="M13.5 3.5L20.5 10.5C21.8284 11.8284 21.8284 13.9716 20.5 15.3C19.1716 16.6284 17.0284 16.6284 15.7 15.3L15 14.6" />
                <line x1="9" y1="15" x2="15" y2="9" />
              </svg>
            }
            title="등록된 약이 없어요"
            description="약을 등록하면 대신 약 사주기에서 비교할 수 있어요"
            actionLabel="약 등록"
            actionHref="/my-meds/add"
          />
        )}

        {/* 안내 문구 */}
        <p className="mt-6 text-center text-xs text-[var(--color-text-tertiary)]">
          병명/진단/복용 이유는 입력하지 않아요
        </p>
      </div>
    </div>
  );
}
