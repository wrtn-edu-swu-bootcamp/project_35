import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SafetyNotice } from "@/components/common/safety-notice";

export default function HomePage() {
  // TODO: 실제 데이터 연동 시 서버 컴포넌트에서 가져오기
  const medsCount = 0;
  const recentMeds: string[] = [];
  const familyGroup = null;
  const memberCount = 0;

  return (
    <div className="px-4 py-6">
      {/* 헤더 */}
      <header className="mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">
            홈
          </h1>
          <Link
            href="/settings"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--color-text-secondary)] hover:bg-[var(--color-divider)]"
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
        <SafetyNotice className="mt-4" />
      </header>

      {/* 메인 CTA: 대신 약 사주기 */}
      <section className="mb-6">
        <Link href="/quick-check" className="block">
          <Card className="border-none bg-[var(--color-primary)] text-white transition-opacity hover:opacity-95">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">대신 약 사주기</h2>
                  <p className="mt-1 text-sm opacity-90">
                    10~20초 내 결과(상태+근거+다음 행동)
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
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
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      </section>

      {/* 내 약 요약 */}
      <section className="mb-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                  내 약 요약
                </h3>
                {medsCount > 0 ? (
                  <>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                      등록: {medsCount}개
                    </p>
                    {recentMeds.length > 0 && (
                      <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
                        최근 등록: {recentMeds.slice(0, 2).join(", ")}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    등록된 약이 없어요
                  </p>
                )}
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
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
                  <path d="M10.5 20.5L3.5 13.5C2.17157 12.1716 2.17157 10.0284 3.5 8.7C4.82843 7.37157 6.97157 7.37157 8.3 8.7L9 9.4" />
                  <path d="M13.5 3.5L20.5 10.5C21.8284 11.8284 21.8284 13.9716 20.5 15.3C19.1716 16.6284 17.0284 16.6284 15.7 15.3L15 14.6" />
                  <line x1="9" y1="15" x2="15" y2="9" />
                </svg>
              </div>
            </div>
            <div className="mt-4">
              {medsCount > 0 ? (
                <Button variant="secondary" asChild className="w-full">
                  <Link href="/my-meds">내 약 보러가기</Link>
                </Button>
              ) : (
                <Button asChild className="w-full">
                  <Link href="/my-meds/add">약 등록하기</Link>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 가족 그룹 */}
      <section className="mb-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                  가족 그룹
                </h3>
                {familyGroup ? (
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    {familyGroup} (구성원 {memberCount}명)
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    가족을 초대해 선택 공유를 시작하세요
                  </p>
                )}
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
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
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
            </div>
            <div className="mt-4">
              {familyGroup ? (
                <Button variant="secondary" asChild className="w-full">
                  <Link href="/family">가족 보러가기</Link>
                </Button>
              ) : (
                <Button variant="secondary" asChild className="w-full">
                  <Link href="/family">가족 만들기 / 초대</Link>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

