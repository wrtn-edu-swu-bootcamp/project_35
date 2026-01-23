"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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

function AddMedContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefillName = searchParams.get("prefill");

  const [searchQuery, setSearchQuery] = useState(prefillName || "");
  const [results, setResults] = useState<DrugSearchResult[]>([]);
  const [selectedDrug, setSelectedDrug] = useState<DrugSearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDirectInput, setShowDirectInput] = useState(false);
  const [directInputName, setDirectInputName] = useState("");
  const [directInputIngredients, setDirectInputIngredients] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // 디바운스된 검색
  const searchDrugs = useCallback(async (query: string) => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await searchDrugsGlobal(query, 15);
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
    if (selectedDrug || showDirectInput) return;

    const timer = setTimeout(() => {
      searchDrugs(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, searchDrugs, selectedDrug, showDirectInput]);

  const handleRegister = async () => {
    if (!selectedDrug && !(showDirectInput && directInputName.trim())) return;

    setIsSaving(true);
    try {
      // 로컬 스토리지에서 기존 약 목록 가져오기
      const myMeds = JSON.parse(localStorage.getItem("myMeds") || "[]");

      // 새 약 추가
      const newMed = showDirectInput
        ? {
            id: `med-${Date.now()}`,
            name: directInputName.trim(),
            genericName: "",
            ingredients: directInputIngredients
              ? directInputIngredients.split(",").map((s) => s.trim())
              : [],
            source: "user",
            sourceLabel: "직접 입력",
            country: undefined,
            isShared: false,
            sharedCount: 0,
            createdAt: new Date().toISOString(),
          }
        : {
            id: selectedDrug!.id,
            name: selectedDrug!.name,
            genericName: selectedDrug!.genericName || "",
            ingredients: selectedDrug!.activeIngredients,
            source: selectedDrug!.source,
            sourceLabel: selectedDrug!.sourceLabel,
            country: selectedDrug!.country,
            manufacturer: selectedDrug!.manufacturer,
            dosageForm: selectedDrug!.dosageForm,
            isShared: false,
            sharedCount: 0,
            createdAt: new Date().toISOString(),
          };

      // 중복 체크 (같은 이름의 약이 있는지)
      const exists = myMeds.some((med: any) => med.name === newMed.name);
      if (exists) {
        alert("이미 등록된 약입니다.");
        return;
      }

      myMeds.push(newMed);
      localStorage.setItem("myMeds", JSON.stringify(myMeds));

      // 짧은 지연 후 목록 페이지로 이동
      await new Promise((resolve) => setTimeout(resolve, 500));
      router.push("/my-meds");
    } finally {
      setIsSaving(false);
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
        {!showDirectInput ? (
          <>
            {/* 안내 */}
            <div className="mb-6">
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                복용 중인 약 등록
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                국내외 약물을 검색해서 등록하세요
              </p>
            </div>

            {/* 선택된 약 표시 */}
            {selectedDrug && (
              <Card className="mb-4 border-[var(--color-primary)] bg-[var(--color-primary-soft)]">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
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
                        {selectedDrug.activeIngredients.length > 0 && (
                          <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">
                            성분: {selectedDrug.activeIngredients.slice(0, 2).join(", ")}
                            {selectedDrug.activeIngredients.length > 2 &&
                              ` 외 ${selectedDrug.activeIngredients.length - 2}개`}
                          </p>
                        )}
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
                  />
                  <p className="mt-2 text-xs text-[var(--color-text-tertiary)]">
                    🇰🇷 국내 + 🇺🇸 해외 (FDA) 약물 통합 검색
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
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 text-base">
                              {getCountryFlag(drug.country)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-medium text-[var(--color-text-primary)]">
                                {drug.name}
                              </p>
                              {drug.activeIngredients.length > 0 && (
                                <p className="mt-0.5 truncate text-xs text-[var(--color-text-secondary)]">
                                  성분: {drug.activeIngredients.slice(0, 2).join(", ")}
                                </p>
                              )}
                              <Badge
                                variant={
                                  drug.source === "korea" ? "primary" : "default"
                                }
                                className="mt-1 text-[10px]"
                              >
                                {drug.sourceLabel}
                              </Badge>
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
                    </CardContent>
                  </Card>
                ) : null}
              </>
            )}

            {/* 직접 입력 버튼 */}
            <div className="mb-6 border-t border-[var(--color-border)] pt-4">
              <button
                className="flex w-full items-center justify-between rounded-xl border border-dashed border-[var(--color-border)] p-4 text-left transition-colors hover:bg-[var(--color-divider)]"
                onClick={() => setShowDirectInput(true)}
              >
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">
                    직접 입력으로 등록
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--color-text-tertiary)]">
                    해외약/건기식 등 검색에 없는 약
                  </p>
                </div>
                <Badge variant="unknown">확인불가</Badge>
              </button>
            </div>
          </>
        ) : (
          <>
            {/* 직접 입력 폼 */}
            <div className="mb-6">
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                직접 입력으로 등록
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                검색에 없는 약을 직접 입력해서 등록하세요
              </p>
            </div>

            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]">
                약 이름 *
              </label>
              <Input
                placeholder="예: 해외 직구 감기약"
                value={directInputName}
                onChange={(e) => setDirectInputName(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]">
                성분 (선택)
              </label>
              <Input
                placeholder="성분표 원문 (쉼표로 구분, 모르면 비워도 됨)"
                value={directInputIngredients}
                onChange={(e) => setDirectInputIngredients(e.target.value)}
              />
            </div>

            <Card className="mb-6 border-dashed bg-amber-50">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Badge variant="unknown">확인불가</Badge>
                  <p className="text-xs text-amber-800">
                    직접 입력한 약은 비교 시 "확인불가"로 표시돼요.
                    정확한 비교를 위해 제품명/성분표를 약사에게 보여주세요.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Button
              variant="outline"
              className="mb-4 w-full"
              onClick={() => {
                setShowDirectInput(false);
                setDirectInputName("");
                setDirectInputIngredients("");
              }}
            >
              검색으로 돌아가기
            </Button>
          </>
        )}

        {/* 안내 문구 */}
        <div className="rounded-xl bg-[var(--color-divider)] p-3">
          <p className="text-xs text-[var(--color-text-secondary)]">
            💡 병명/진단/복용 이유는 입력하지 않아요. 성분 정보만 저장됩니다.
          </p>
        </div>
      </div>

      {/* 하단 CTA */}
      <div className="sticky bottom-20 border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4">
        <Button
          className="w-full"
          size="lg"
          disabled={
            (!selectedDrug && !(showDirectInput && directInputName.trim())) ||
            isSaving
          }
          onClick={handleRegister}
        >
          {isSaving ? "등록 중..." : "등록하기"}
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

export default function AddMedPage() {
  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="약 등록" showBack />
      <Suspense fallback={<LoadingState />}>
        <AddMedContent />
      </Suspense>
    </div>
  );
}
