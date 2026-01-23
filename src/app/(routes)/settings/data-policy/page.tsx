import { TopBar } from "@/components/common/top-bar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DataPolicyPage() {
  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="데이터 출처/정확도 안내" showBack />

      <div className="flex-1 px-4 py-6">
        {/* 출처 우선순위 */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="mb-3 font-medium text-[var(--color-text-primary)]">
              출처 우선순위 (국내)
            </h3>
            <ol className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-bold text-white">
                  1
                </span>
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">
                    의약품안전나라 (식약처)
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    성분/주의사항 등 공식 데이터
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-xs font-bold text-[var(--color-primary)]">
                  2
                </span>
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">
                    공공데이터포털/공공기관 데이터
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    병용금기 데이터 파일 등
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-500">
                  3
                </span>
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">
                    사용자 입력
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    해외약/건기식 등 → "검증 전/확인불가"로 라벨링
                  </p>
                </div>
              </li>
            </ol>
          </CardContent>
        </Card>

        {/* 확인불가 안내 */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center gap-2">
              <Badge variant="unknown">확인불가</Badge>
              <span className="font-medium text-[var(--color-text-primary)]">
                란?
              </span>
            </div>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400" />
                데이터 미포함 (공식 DB에 없는 약)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400" />
                표준화 실패 (성분명 매칭 불가)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400" />
                사용자 직접 입력 (검증 불가)
              </li>
            </ul>
            <div className="mt-4 rounded-lg bg-[var(--color-divider)] p-3">
              <p className="text-xs text-[var(--color-text-secondary)]">
                <strong>다음 행동:</strong> 제품명/성분표를 약사에게 제시하여
                병용 가능 여부를 확인하세요.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 배지 설명 */}
        <Card>
          <CardContent className="p-4">
            <h3 className="mb-3 font-medium text-[var(--color-text-primary)]">
              배지 설명
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Badge variant="default" dot>
                  공개 데이터 기반
                </Badge>
                <span className="text-xs text-[var(--color-text-secondary)]">
                  공식 출처에서 확인된 약
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="unknown" dot>
                  사용자 입력
                </Badge>
                <span className="text-xs text-[var(--color-text-secondary)]">
                  직접 입력, 검증 전
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="shared" dot>
                  공유됨
                </Badge>
                <span className="text-xs text-[var(--color-text-secondary)]">
                  가족에게 공유된 약
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="private" dot>
                  비공개
                </Badge>
                <span className="text-xs text-[var(--color-text-secondary)]">
                  나만 볼 수 있는 약
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
