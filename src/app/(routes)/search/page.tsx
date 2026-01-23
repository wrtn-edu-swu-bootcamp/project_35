"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

// 국기 이모지 (국가 코드 기반)
function getCountryFlag(country?: string) {
  switch (country) {
    case "US":
      return "🇺🇸";
    case "KR":
      return "🇰🇷";
    case "EU":
      return "🇪🇺";
    default:
      return "🌍";
  }
}

export default function DrugSearchPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<DrugSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // 디바운스된 검색
  const searchDrugs = useCallback(async (query: string) => {
    if (query.length < 2) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const response = await searchDrugsGlobal(query, 20);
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
    const timer = setTimeout(() => {
      searchDrugs(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, searchDrugs]);

  const handleDrugSelect = (drug: DrugSearchResult) => {
    // 약 상세 페이지로 이동 또는 등록 페이지로 이동
    router.push(`/search/${drug.id}?name=${encodeURIComponent(drug.name)}`);
  };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col bg-[var(--color-bg)]">
      <TopBar title="약 검색" showBack />

      <div className="flex-1 px-4 py-4">
        {/* 검색 입력 */}
        <div className="sticky top-14 z-30 -mx-4 bg-[var(--color-bg)] px-4 pb-4">
          <Input
            placeholder="약 이름, 성분명으로 검색 (국내/해외)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<SearchIcon />}
            className="text-base"
          />
          <p className="mt-2 text-xs text-[var(--color-text-tertiary)]">
            🇰🇷 국내 (식약처) + 🇺🇸 해외 (FDA) 데이터 통합 검색
          </p>
        </div>

        {/* 검색 결과 */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-divider)] border-t-[var(--color-primary)]" />
              <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                전세계 약물 데이터 검색 중...
              </p>
            </div>
          </div>
        ) : hasSearched && results.length === 0 ? (
          <div className="py-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-divider)]">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-[var(--color-text-tertiary)]"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h3 className="text-base font-medium text-[var(--color-text-primary)]">
              검색 결과가 없어요
            </h3>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              다른 이름이나 성분명으로 검색해보세요
            </p>
          </div>
        ) : results.length > 0 ? (
          <div className="space-y-2">
            {results.map((drug) => (
              <Card
                key={drug.id}
                className="cursor-pointer transition-colors hover:bg-[var(--color-divider)]"
                onClick={() => handleDrugSelect(drug)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-base">
                          {getCountryFlag(drug.country)}
                        </span>
                        <h3 className="truncate text-base font-semibold text-[var(--color-text-primary)]">
                          {drug.name}
                        </h3>
                      </div>
                      {drug.genericName && drug.genericName !== drug.name && (
                        <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
                          {drug.genericName}
                        </p>
                      )}
                      {drug.activeIngredients.length > 0 && (
                        <p className="mt-1 truncate text-xs text-[var(--color-text-tertiary)]">
                          성분: {drug.activeIngredients.slice(0, 3).join(", ")}
                          {drug.activeIngredients.length > 3 &&
                            ` 외 ${drug.activeIngredients.length - 3}개`}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Badge
                          variant={
                            drug.source === "korea"
                              ? "primary"
                              : drug.source === "fda"
                              ? "default"
                              : "unknown"
                          }
                        >
                          {drug.sourceLabel}
                        </Badge>
                        {drug.dosageForm && (
                          <Badge variant="default">{drug.dosageForm}</Badge>
                        )}
                      </div>
                    </div>
                    <svg
                      className="mt-1 h-5 w-5 flex-shrink-0 text-[var(--color-text-tertiary)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* 초기 상태 */
          <div className="py-8">
            <div className="mb-6 rounded-xl bg-[var(--color-primary-soft)] p-4">
              <h3 className="mb-2 font-semibold text-[var(--color-text-primary)]">
                🌍 전세계 약물 검색
              </h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li className="flex items-center gap-2">
                  <span>🇰🇷</span>
                  <span>국내 의약품 (식약처 데이터)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>🇺🇸</span>
                  <span>미국 FDA 승인 의약품</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>💊</span>
                  <span>영양제, 건강기능식품 포함</span>
                </li>
              </ul>
            </div>

            <h3 className="mb-3 text-sm font-medium text-[var(--color-text-secondary)]">
              인기 검색어
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "타이레놀",
                "Tylenol",
                "이부프로펜",
                "Ibuprofen",
                "오메가3",
                "비타민D",
                "Advil",
              ].map((term) => (
                <button
                  key={term}
                  className="rounded-full bg-[var(--color-divider)] px-3 py-1.5 text-sm text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-border)]"
                  onClick={() => setSearchQuery(term)}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
