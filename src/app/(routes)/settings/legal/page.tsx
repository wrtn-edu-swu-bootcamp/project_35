import { TopBar } from "@/components/common/top-bar";
import { Card, CardContent } from "@/components/ui/card";

export default function LegalPage() {
  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="개인정보/약관/고지" showBack />

      <div className="flex-1 px-4 py-6">
        {/* 핵심 고지 */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="mb-3 font-medium text-[var(--color-text-primary)]">
              핵심 고지 (요약)
            </h3>
            <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-primary)]" />
                본 서비스는 의료 조언/진단/처방이 아닙니다
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-primary)]" />
                복용/구매 전 약사·의사 상담을 권장합니다
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-primary)]" />
                응급/이상반응 시 119 또는 의료기관 방문
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 응급 안내 */}
        <Card className="mb-6 border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <h3 className="mb-2 font-medium text-amber-800">
              응급/부작용 안내
            </h3>
            <p className="text-sm text-amber-700">
              복용 후 호흡곤란, 전신 발진, 심한 어지러움 등 이상반응이 발생하면
              즉시 의료기관을 방문하거나 119에 연락하세요.
            </p>
          </CardContent>
        </Card>

        {/* 링크들 */}
        <div className="space-y-3">
          <a
            href="#"
            className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-white p-4 transition-colors hover:bg-[var(--color-divider)]"
          >
            <span className="text-sm text-[var(--color-text-primary)]">
              개인정보 처리방침 (전문)
            </span>
            <svg
              className="h-4 w-4 text-[var(--color-text-tertiary)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
          <a
            href="#"
            className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-white p-4 transition-colors hover:bg-[var(--color-divider)]"
          >
            <span className="text-sm text-[var(--color-text-primary)]">
              서비스 이용약관 (전문)
            </span>
            <svg
              className="h-4 w-4 text-[var(--color-text-tertiary)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
