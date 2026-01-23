"use client";

import Link from "next/link";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FamilyProtectIcon } from "@/components/icons/pharmacy-icons";

// 임시 데이터
const mockFamilyGroup = {
  id: "1",
  name: "우리 가족",
  members: [
    { id: "1", nickname: "나", sharedMedsCount: 3, isMe: true, avatar: "😊" },
    { id: "2", nickname: "엄마", sharedMedsCount: 5, isMe: false, avatar: "👩" },
    { id: "3", nickname: "아빠", sharedMedsCount: 2, isMe: false, avatar: "👨" },
  ],
};

// const mockFamilyGroup = null; // 가족 없는 경우

export default function FamilyPage() {
  // TODO: 실제 API에서 데이터 가져오기
  const familyGroup = mockFamilyGroup;

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col bg-[var(--color-bg)]">
      <TopBar
        title="가족"
        rightAction={
          familyGroup && (
            <Link
              href="/family/invite"
              className="flex h-10 items-center rounded-xl px-3 text-sm font-medium text-[var(--color-primary)] hover:bg-[var(--color-divider)]"
            >
              초대
            </Link>
          )
        }
      />

      <div className="flex-1 px-4 py-4">
        {familyGroup ? (
          <>
            {/* 그룹 정보 카드 */}
            <Card className="mb-6 overflow-hidden border-none bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-pressed)] text-white">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-80">가족 그룹</p>
                    <h2 className="mt-1 text-xl font-bold">{familyGroup.name}</h2>
                    <p className="mt-1 text-sm opacity-80">
                      구성원 {familyGroup.members.length}명
                    </p>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                    <FamilyProtectIcon size={40} />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 초대 버튼 */}
            <Button asChild className="mb-6 w-full" size="lg">
              <Link href="/family/invite">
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
                가족 초대하기
              </Link>
            </Button>

            {/* 구성원 목록 */}
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-[var(--color-text-primary)]">
                구성원
              </h3>
              <span className="text-sm text-[var(--color-text-secondary)]">
                {familyGroup.members.length}명
              </span>
            </div>

            <div className="space-y-2">
              {familyGroup.members.map((member) => (
                <Link
                  key={member.id}
                  href={member.isMe ? "/my-meds" : `/family/${member.id}`}
                >
                  <Card className="transition-all hover:shadow-md">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        {/* 아바타 */}
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-2xl">
                          {member.avatar}
                        </div>

                        {/* 정보 */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-[var(--color-text-primary)]">
                              {member.nickname}
                            </p>
                            {member.isMe && (
                              <Badge variant="primary" className="text-[10px]">
                                나
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-[var(--color-text-secondary)]">
                            공유된 약 {member.sharedMedsCount}개
                          </p>
                        </div>

                        {/* 화살표 */}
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
              ))}
            </div>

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
                    약 성분/주의사항만 공유되며, 병명/진단 정보는 공유되지 않아요.
                  </p>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          /* 가족 없는 상태 */
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[var(--color-primary-soft)]">
              <FamilyProtectIcon size={56} />
            </div>
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
              가족 그룹이 없어요
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              가족을 만들어 선택 공유를 시작하세요
            </p>

            <div className="mt-6 w-full max-w-xs space-y-3">
              <Button asChild className="w-full" size="lg">
                <Link href="/family/create">가족 만들기</Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="/family/join">초대 코드로 참여</Link>
              </Button>
            </div>

            {/* 설명 카드 */}
            <Card className="mt-8 w-full border-dashed bg-[var(--color-divider)]/50">
              <CardContent className="p-4 text-left">
                <h4 className="mb-2 font-semibold text-[var(--color-text-primary)]">
                  가족 그룹이란?
                </h4>
                <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 text-[var(--color-primary)]">✓</span>
                    가족에게 내 약 정보를 선택적으로 공유
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 text-[var(--color-primary)]">✓</span>
                    대신 약 살 때 가족 약과 비교 가능
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 text-[var(--color-primary)]">✓</span>
                    언제든 공유 철회 가능
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
