"use client";

import { use } from "react";
import { TopBar } from "@/components/common/top-bar";
import { MedCard } from "@/components/common/med-card";
import { EmptyState } from "@/components/common/empty-state";
import { Card, CardContent } from "@/components/ui/card";

// 멤버별 목업 데이터
const mockMembersData: Record<
  string,
  {
    id: string;
    nickname: string;
    avatar: string;
    sharedMeds: {
      id: string;
      name: string;
      ingredients: string[];
      source: "official" | "user";
      updatedAt?: string;
    }[];
  }
> = {
  "1": {
    id: "1",
    nickname: "나",
    avatar: "😊",
    sharedMeds: [
      {
        id: "1",
        name: "타이레놀 500mg",
        ingredients: ["아세트아미노펜 500mg"],
        source: "official",
        updatedAt: "2024-01-15",
      },
      {
        id: "2",
        name: "판콜에이 내복액",
        ingredients: ["아세트아미노펜", "클로르페니라민"],
        source: "official",
        updatedAt: "2024-01-10",
      },
      {
        id: "3",
        name: "비타민D 1000IU",
        ingredients: ["콜레칼시페롤"],
        source: "official",
        updatedAt: "2024-01-05",
      },
    ],
  },
  "2": {
    id: "2",
    nickname: "엄마",
    avatar: "👩",
    sharedMeds: [
      {
        id: "m1",
        name: "혈압약 (아모디핀 5mg)",
        ingredients: ["암로디핀 5mg"],
        source: "official",
        updatedAt: "2024-01-10",
      },
      {
        id: "m2",
        name: "당뇨약 (메트포르민 500mg)",
        ingredients: ["메트포르민 500mg"],
        source: "official",
        updatedAt: "2024-01-08",
      },
      {
        id: "m3",
        name: "비타민D 1000IU",
        ingredients: ["콜레칼시페롤"],
        source: "user",
      },
      {
        id: "m4",
        name: "오메가3",
        ingredients: ["EPA", "DHA"],
        source: "official",
        updatedAt: "2024-01-05",
      },
      {
        id: "m5",
        name: "칼슘제",
        ingredients: ["탄산칼슘 500mg"],
        source: "official",
        updatedAt: "2024-01-03",
      },
    ],
  },
  "3": {
    id: "3",
    nickname: "아빠",
    avatar: "👨",
    sharedMeds: [
      {
        id: "d1",
        name: "고지혈증약 (아토바스타틴 10mg)",
        ingredients: ["아토바스타틴칼슘 10mg"],
        source: "official",
        updatedAt: "2024-01-12",
      },
      {
        id: "d2",
        name: "위장약 (란소프라졸 30mg)",
        ingredients: ["란소프라졸 30mg"],
        source: "official",
        updatedAt: "2024-01-10",
      },
    ],
  },
};

// 기본 멤버 데이터 (찾지 못할 경우)
const defaultMember = {
  id: "unknown",
  nickname: "알 수 없음",
  avatar: "❓",
  sharedMeds: [],
};

export default function FamilyMemberPage({
  params,
}: {
  params: Promise<{ memberId: string }>;
}) {
  const { memberId } = use(params);

  // memberId에 해당하는 멤버 데이터 가져오기
  const member = mockMembersData[memberId] || defaultMember;

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title={`${member.nickname} — 공유된 약`} showBack />

      <div className="flex-1 px-4 py-4">
        {/* 멤버 정보 */}
        <Card className="mb-6">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-2xl">
              {member.avatar}
            </div>
            <div>
              <p className="text-lg font-semibold text-[var(--color-text-primary)]">
                {member.nickname}
              </p>
              <p className="text-sm text-[var(--color-text-secondary)]">
                공유된 약 {member.sharedMeds.length}개
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 공유된 약 목록 */}
        {member.sharedMeds.length > 0 ? (
          <>
            <h3 className="mb-3 font-medium text-[var(--color-text-primary)]">
              공유된 약 목록
            </h3>
            <div className="space-y-3">
              {member.sharedMeds.map((med) => (
                <MedCard
                  key={med.id}
                  id={med.id}
                  name={med.name}
                  ingredients={med.ingredients}
                  source={med.source}
                  updatedAt={med.updatedAt}
                />
              ))}
            </div>
          </>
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
            title="아직 공유된 약이 없어요"
            description={`${member.nickname}님이 약을 공유하면 여기에 표시돼요`}
          />
        )}

        {/* 안내 문구 */}
        <Card className="mt-6 border-dashed bg-[var(--color-divider)]/50">
          <CardContent className="p-4">
            <div className="flex items-start gap-2">
              <svg
                className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-text-tertiary)]"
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
              <p className="text-xs text-[var(--color-text-secondary)]">
                공유되지 않은 약은 목록에 보이지 않아요.
                여기 표시된 약만 {member.nickname}님이 공유를 허용한 약이에요.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
