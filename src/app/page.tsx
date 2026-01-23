"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  HeroIllustration,
  DrugSearchIcon,
  FamilyProtectIcon,
  DrugCheckIcon,
  PillIcon,
} from "@/components/icons/pharmacy-icons";

export default function HomePage() {
  const [medsCount, setMedsCount] = useState(0);
  const [profile, setProfile] = useState<{ nickname: string } | null>(null);

  // 데이터 불러오기
  useEffect(() => {
    try {
      // 내 약 개수
      const savedMeds = localStorage.getItem("myMeds");
      if (savedMeds) {
        const meds = JSON.parse(savedMeds);
        setMedsCount(meds.length);
      }

      // 프로필 정보
      const savedProfile = localStorage.getItem("userProfile");
      if (savedProfile) {
        const profileData = JSON.parse(savedProfile);
        setProfile(profileData);
      }
    } catch (error) {
      console.error("Failed to load data:", error);
    }
  }, []);

  const familyGroup = null; // TODO: 실제 가족 그룹 데이터
  const memberCount = 3; // TODO: 실제 구성원 수

  return (
    <div className="bg-gradient-to-b from-[var(--color-primary-soft)] to-[var(--color-bg)]">
      {/* 히어로 섹션 */}
      <section className="relative px-4 pb-6 pt-8">
        {/* 상단 로고/설정 */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]">
              <PillIcon size={24} className="text-white" />
            </div>
            <span className="text-lg font-bold text-[var(--color-text-primary)]">
              약속
            </span>
          </div>
          <div className="flex items-center gap-2">
            {profile && (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-white text-sm font-semibold">
                {profile.nickname.charAt(0).toUpperCase()}
              </div>
            )}
            <Link
              href="/settings"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--color-text-secondary)] hover:bg-white/50"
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
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            </Link>
          </div>
        </div>

        {/* 인사말 */}
        {profile && (
          <p className="mb-2 text-sm text-[var(--color-text-secondary)]">
            안녕하세요, {profile.nickname}님
          </p>
        )}

        {/* 메인 타이틀 + 일러스트 */}
        <div className="relative mb-6">
          <div className="relative z-10">
            <h1 className="text-2xl font-bold leading-tight text-[var(--color-text-primary)]">
              약 성분 알아보기
            </h1>
            <p className="mt-2 text-base text-[var(--color-text-secondary)]">
              국내외 약물 정보를 검색하고
              <br />
              가족과 안전하게 공유하세요
            </p>
          </div>
          <HeroIllustration className="absolute -right-4 -top-4 h-32 w-40 opacity-90" />
        </div>

        {/* 메인 CTA: 대신 약 사주기 */}
        <Link href="/quick-check" className="block">
          <Card className="overflow-hidden border-none bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/20">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="mb-1 inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    인기
                  </div>
                  <h2 className="text-xl font-bold">대신 약 사주기</h2>
                  <p className="mt-1 text-sm opacity-90">
                    약국에서 살 약, 미리 확인해보세요
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
                  <DrugSearchIcon size={40} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm opacity-80">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                10~20초 내 결과 확인
              </div>
            </CardContent>
          </Card>
        </Link>
      </section>

      {/* 빠른 메뉴 섹션 */}
      <section className="px-4 pb-6">
        <h2 className="mb-3 text-sm font-semibold text-[var(--color-text-secondary)]">
          빠른 메뉴
        </h2>
        <div className="grid grid-cols-3 gap-3">
          <Link href="/search" className="block">
            <Card className="h-full border-none bg-white shadow-sm transition-all hover:shadow-md">
              <CardContent className="flex flex-col items-center p-4 text-center">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-[var(--color-text-primary)]">
                  약 검색
                </span>
              </CardContent>
            </Card>
          </Link>

          <Link href="/my-meds/add" className="block">
            <Card className="h-full border-none bg-white shadow-sm transition-all hover:shadow-md">
              <CardContent className="flex flex-col items-center p-4 text-center">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#22C55E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-[var(--color-text-primary)]">
                  약 등록
                </span>
              </CardContent>
            </Card>
          </Link>

          <Link href="/family/invite" className="block">
            <Card className="h-full border-none bg-white shadow-sm transition-all hover:shadow-md">
              <CardContent className="flex flex-col items-center p-4 text-center">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#A855F7"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <line x1="20" y1="8" x2="20" y2="14" />
                    <line x1="23" y1="11" x2="17" y2="11" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-[var(--color-text-primary)]">
                  가족 초대
                </span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* 내 약 & 가족 섹션 */}
      <section className="space-y-3 px-4 pb-6">
        {/* 내 약 요약 */}
        <Link href="/my-meds" className="block">
          <Card className="border-none bg-white shadow-sm transition-all hover:shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)]">
                  <DrugCheckIcon size={36} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[var(--color-text-primary)]">
                    내 약 관리
                  </h3>
                  {medsCount > 0 ? (
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      등록된 약 {medsCount}개
                    </p>
                  ) : (
                    <p className="text-sm text-[var(--color-text-tertiary)]">
                      복용 중인 약을 등록해보세요
                    </p>
                  )}
                </div>
                <svg
                  className="h-5 w-5 text-[var(--color-text-tertiary)]"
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
        </Link>

        {/* 가족 그룹 */}
        <Link href="/family" className="block">
          <Card className="border-none bg-white shadow-sm transition-all hover:shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50">
                  <FamilyProtectIcon size={36} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[var(--color-text-primary)]">
                    가족 그룹
                  </h3>
                  {familyGroup ? (
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {familyGroup} (구성원 {memberCount}명)
                    </p>
                  ) : (
                    <p className="text-sm text-[var(--color-text-tertiary)]">
                      가족을 초대해 안전하게 공유하세요
                    </p>
                  )}
                </div>
                <svg
                  className="h-5 w-5 text-[var(--color-text-tertiary)]"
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
        </Link>
      </section>

      {/* 서비스 소개 섹션 */}
      <section className="px-4 pb-6">
        <Card className="border-dashed border-[var(--color-border)] bg-[var(--color-divider)]/50">
          <CardContent className="p-4">
            <h3 className="mb-3 text-sm font-semibold text-[var(--color-text-primary)]">
              이런 분들께 추천해요
            </h3>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-xs text-[var(--color-primary)]">
                  ✓
                </span>
                부모님 약 대신 사러 가는 자녀
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-xs text-[var(--color-primary)]">
                  ✓
                </span>
                여러 약을 함께 복용하는 분
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-xs text-[var(--color-primary)]">
                  ✓
                </span>
                해외 직구 약/영양제 복용하는 분
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* 안전 고지 */}
      <section className="px-4 pb-8">
        <div className="rounded-xl bg-amber-50 p-3">
          <div className="flex items-start gap-2">
            <svg
              className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600"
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
            <p className="text-xs leading-relaxed text-amber-800">
              본 서비스는 의료 조언이 아닌 <strong>참고 정보</strong>예요.
              복용/구매 전 약사·의사와 상담하세요.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
