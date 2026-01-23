"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SafetyNotice } from "@/components/common/safety-notice";
import {
  searchDrugsGlobal,
  type DrugSearchResult,
} from "@/lib/drug-search";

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

// 국기 이모지
function getCountryFlag(country?: string) {
  switch (country) {
    case "US":
      return "🇺🇸";
    case "KR":
      return "🇰🇷";
    default:
      return "🌍";
  }
}

function QuickCheckContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefillDrug = searchParams.get("drug");

  const [searchQuery, setSearchQuery] = useState(prefillDrug || "");
  const [results, setResults] = useState<DrugSearchResult[]>([]);
  const [selectedDrug, setSelectedDrug] = useState<DrugSearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // 디바운스된 검색
  const searchDrugs = useCallback(async (query: string) => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await searchDrugsGlobal(query, 10);
      setResults(response.results);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 디바운스 효과
  useEffect(() => {
    if (selectedDrug) return; // 선택된 약이 있으면 검색하지 않음

    const timer = setTimeout(() => {
      searchDrugs(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, searchDrugs, selectedDrug]);

  const handleCompare = () => {
    if (selectedDrug) {
      router.push(
        `/quick-check/result?drug=${encodeURIComponent(selectedDrug.name)}&source=${selectedDrug.source}`
      );
    } else if (searchQuery.trim()) {
      router.push(
        `/quick-check/result?drug=${encodeURIComponent(searchQuery)}&source=user`
      );
    }
  };

  const handleSelectDrug = (drug: DrugSearchResult) => {
    setSelectedDrug(drug);
    setSearchQuery(drug.name);
    setResults([]);
  };

  const handleClearSelection = () => {
    setSelectedDrug(null);
    setSearchQuery("");
  };

  return (
    <>
      <div className="flex-1 px-4 py-6">
        {/* 안내 문구 */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
            약국에서 살 약, 미리 확인하세요
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            구매하려는 약을 검색하면 복용 중인 약과 비교해드려요
          </p>
        </div>

        {/* 선택된 약 표시 */}
        {selectedDrug && (
          <Card className="mb-4 border-[var(--color-primary)] bg-[var(--color-primary-soft)]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">
                    {getCountryFlag(selectedDrug.country)}
                  </span>
                  <div>
                    <p className="font-semibold text-[var(--color-text-primary)]">
                      {selectedDrug.name}
                    </p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      {selectedDrug.sourceLabel}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleClearSelection}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-text-tertiary)] hover:bg-white"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 검색 입력 */}
        {!selectedDrug && (
          <>
            <div className="mb-4">
              <Input
                placeholder="약 이름 검색 (국내/해외 통합)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<SearchIcon />}
                className="text-lg"
              />
              <p className="mt-2 text-xs text-[var(--color-text-tertiary)]">
                🇰🇷 국내 + 🇺🇸 해외 약물 통합 검색
              </p>
            </div>

            {/* 검색 결과 */}
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--color-divider)] border-t-[var(--color-primary)]" />
              </div>
            ) : results.length > 0 ? (
              <div className="mb-6 space-y-2">
                {results.map((drug) => (
                  <Card
                    key={drug.id}
                    className="cursor-pointer transition-colors hover:bg-[var(--color-divider)]"
                    onClick={() => handleSelectDrug(drug)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <span className="text-base">
                          {getCountryFlag(drug.country)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-[var(--color-text-primary)]">
                            {drug.name}
                          </p>
                          <div className="mt-1 flex items-center gap-2">
                            <Badge
                              variant={
                                drug.source === "korea" ? "primary" : "default"
                              }
                              className="text-[10px]"
                            >
                              {drug.sourceLabel}
                            </Badge>
                            {drug.activeIngredients.length > 0 && (
                              <span className="truncate text-xs text-[var(--color-text-tertiary)]">
                                {drug.activeIngredients[0]}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : searchQuery.length >= 2 ? (
              <Card className="mb-6">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    일치하는 결과가 없어요
                  </p>
                  <Button
                    variant="secondary"
                    className="mt-3"
                    onClick={() => {
                      setSelectedDrug({
                        id: `user-${Date.now()}`,
                        name: searchQuery,
                        activeIngredients: [],
                        source: "user",
                        sourceLabel: "직접 입력",
                      });
                    }}
                  >
                    "{searchQuery}" 직접 입력으로 비교
                  </Button>
                </CardContent>
              </Card>
            ) : null}
          </>
        )}

        {/* 비교 대상 안내 */}
        <Card className="mb-6 border-dashed">
          <CardContent className="p-4">
            <h3 className="mb-2 text-sm font-semibold text-[var(--color-text-primary)]">
              비교 대상
            </h3>
            <div className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-xs">
                  1
                </span>
                <span>내가 등록한 약</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-xs">
                  2
                </span>
                <span>가족이 공유한 약</span>
              </div>
            </div>
            <p className="mt-3 text-xs text-[var(--color-text-tertiary)]">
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
          disabled={!selectedDrug && searchQuery.length < 2}
          onClick={handleCompare}
        >
          비교 시작
        </Button>
      </div>
    </>
  );
}

function LoadingState() {
  return (
    <div className="flex flex-1 items-center justify-center py-12">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-divider)] border-t-[var(--color-primary)]" />
    </div>
  );
}

export default function QuickCheckPage() {
  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="대신 약 사주기" showBack />
      <Suspense fallback={<LoadingState />}>
        <QuickCheckContent />
      </Suspense>
    </div>
  );
}
