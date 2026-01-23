"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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

// 임시 검색 결과
const mockSearchResults = [
  { id: "1", name: "타이레놀 500mg", ingredients: ["아세트아미노펜 500mg"] },
  { id: "2", name: "타이레놀 8시간 이알 서방정", ingredients: ["아세트아미노펜 650mg"] },
  { id: "3", name: "어린이 타이레놀 현탁액", ingredients: ["아세트아미노펜 32mg/ml"] },
];

export default function AddMedPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDrug, setSelectedDrug] = useState<typeof mockSearchResults[0] | null>(null);
  const [showDirectInput, setShowDirectInput] = useState(false);
  const [directInputName, setDirectInputName] = useState("");
  const [directInputIngredients, setDirectInputIngredients] = useState("");

  // TODO: 실제 검색 API 연동
  const searchResults = searchQuery.length >= 2
    ? mockSearchResults.filter((d) =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleRegister = () => {
    if (selectedDrug || (showDirectInput && directInputName)) {
      // TODO: API 호출
      router.push("/my-meds");
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="약 등록" showBack />

      <div className="flex-1 px-4 py-6">
        {!showDirectInput ? (
          <>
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
                        selectedDrug?.id === drug.id
                          ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)]"
                          : "hover:bg-[var(--color-divider)]"
                      }`}
                      onClick={() => setSelectedDrug(drug)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-[var(--color-text-primary)]">
                              {drug.name}
                            </p>
                            <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                              성분: {drug.ingredients.join(", ")}
                            </p>
                            <Badge variant="default" className="mt-2">
                              공개 데이터 기반
                            </Badge>
                          </div>
                          {selectedDrug?.id === drug.id && (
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
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        일치하는 결과가 없어요
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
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
                placeholder="성분표 원문 (모르면 비워도 됨)"
                value={directInputIngredients}
                onChange={(e) => setDirectInputIngredients(e.target.value)}
              />
            </div>

            <Card className="mb-6 border-dashed">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Badge variant="unknown">확인불가</Badge>
                  <p className="text-xs text-[var(--color-text-secondary)]">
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
          disabled={!selectedDrug && !(showDirectInput && directInputName)}
          onClick={handleRegister}
        >
          등록하기
        </Button>
      </div>
    </div>
  );
}
