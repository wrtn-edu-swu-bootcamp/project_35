"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SafetyNotice } from "@/components/common/safety-notice";

// 검색 아이콘
const SearchIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export default function QuickCheckPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDrug, setSelectedDrug] = useState<string | null>(null);

  // TODO: 실제 검색 API 연동
  const searchResults = searchQuery.length >= 2 ? [
    { id: "1", name: "타이레놀 500mg", source: "official" as const },
    { id: "2", name: "판콜에이 내복액", source: "official" as const },
    { id: "3", name: "게보린", source: "official" as const },
  ].filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase())) : [];

  const handleCompare = () => {
    if (selectedDrug) {
      // TODO: 실제 API 호출 후 결과 페이지로 이동
      router.push(`/quick-check/result?drug=${encodeURIComponent(selectedDrug)}`);
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="대신 약 사주기" showBack />

      <div className="flex-1 px-4 py-6">
        {/* 안내 문구 */}
        <p className="mb-6 text-sm text-[var(--color-text-secondary)]">
          구매하려는 약을 검색하세요. 결과는 "가능성" 안내이며 확정 판정이 아니에요.
        </p>

        {/* 검색 입력 */}
        <div className="mb-4">
          <Input
            placeholder="약 이름 입력..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSelectedDrug(null);
            }}
            icon={<SearchIcon />}
            className="text-lg"
          />
        </div>

        {/* 검색 결과 */}
        {searchQuery.length >= 2 && (
          <div className="mb-6 space-y-2">
            {searchResults.length > 0 ? (
              searchResults.map((drug) => (
                <Card
                  key={drug.id}
                  className={`cursor-pointer transition-colors ${
                    selectedDrug === drug.name
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)]"
                      : "hover:bg-[var(--color-divider)]"
                  }`}
                  onClick={() => setSelectedDrug(drug.name)}
                >
                  <CardContent className="flex items-center justify-between p-3">
                    <div>
                      <p className="font-medium text-[var(--color-text-primary)]">
                        {drug.name}
                      </p>
                      <p className="text-xs text-[var(--color-text-tertiary)]">
                        {drug.source === "official" ? "공개 데이터 기반" : "사용자 입력"}
                      </p>
                    </div>
                    {selectedDrug === drug.name && (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    일치하는 결과가 없어요
                  </p>
                  <Button
                    variant="secondary"
                    className="mt-3"
                    onClick={() => setSelectedDrug(searchQuery)}
                  >
                    "{searchQuery}" 직접 입력으로 비교
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* 비교 대상 안내 */}
        <Card className="mb-6 border-dashed">
          <CardContent className="p-4">
            <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
              비교 대상
            </h3>
            <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
              내 약 + (권한 있는) 가족 공유 약
            </p>
            <p className="mt-2 text-xs text-[var(--color-text-tertiary)]">
              * 로그인 후 약을 등록하면 더 정확한 비교가 가능해요
            </p>
          </CardContent>
        </Card>

        {/* 안전 고지 */}
        <SafetyNotice variant="compact" className="mb-6" />
      </div>

      {/* 하단 CTA */}
      <div className="sticky bottom-20 border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4">
        <Button
          className="w-full"
          size="lg"
          disabled={!selectedDrug}
          onClick={handleCompare}
        >
          비교 시작
        </Button>
      </div>
    </div>
  );
}
