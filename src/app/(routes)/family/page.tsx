"use client";

import Link from "next/link";
import { TopBar } from "@/components/common/top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/common/empty-state";

// 임시 데이터
const mockFamilyGroup = {
  id: "1",
  name: "우리 가족",
  members: [
    { id: "1", nickname: "나", sharedMedsCount: 3, isMe: true },
    { id: "2", nickname: "엄마", sharedMedsCount: 5, isMe: false },
    { id: "3", nickname: "아빠", sharedMedsCount: 2, isMe: false },
  ],
};

// const mockFamilyGroup = null; // 가족 없는 경우

export default function FamilyPage() {
  // TODO: 실제 API에서 데이터 가져오기
  const familyGroup = mockFamilyGroup;

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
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
            {/* 그룹 정보 */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
                      {familyGroup.name}
                    </h2>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                      구성원 {familyGroup.members.length}명
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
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
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 초대 버튼 */}
            <Button asChild className="mb-6 w-full">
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
            <h3 className="mb-3 font-medium text-[var(--color-text-primary)]">
              구성원
            </h3>
            <div className="space-y-2">
              {familyGroup.members.map((member) => (
                <Link
                  key={member.id}
                  href={member.isMe ? "/my-meds" : `/family/${member.id}`}
                >
                  <Card className="transition-colors hover:bg-[var(--color-divider)]">
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                          {member.nickname.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-[var(--color-text-primary)]">
                            {member.nickname}
                            {member.isMe && (
                              <span className="ml-1 text-xs text-[var(--color-text-tertiary)]">
                                (나)
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-[var(--color-text-secondary)]">
                            공유된 약 {member.sharedMedsCount}개
                          </p>
                        </div>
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
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* 안내 문구 */}
            <p className="mt-6 text-center text-xs text-[var(--color-text-tertiary)]">
              병명/진단 정보는 공유하지 않아요
            </p>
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
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            }
            title="가족 그룹이 없어요"
            description="가족을 만들어 선택 공유를 시작하세요"
            actionLabel="가족 만들기"
            actionHref="/family/create"
          />
        )}
      </div>
    </div>
  );
}
