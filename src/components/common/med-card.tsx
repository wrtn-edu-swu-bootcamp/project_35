import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface MedCardProps {
  id: string;
  name: string;
  ingredients?: string[];
  source: "official" | "user";
  updatedAt?: string;
  isShared?: boolean;
  href?: string;
  className?: string;
}

export function MedCard({
  id,
  name,
  ingredients,
  source,
  updatedAt,
  isShared,
  href,
  className,
}: MedCardProps) {
  const content = (
    <Card className={cn("transition-colors hover:bg-[var(--color-divider)]", className)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-[var(--color-text-primary)]">
              {name}
            </h3>
            {ingredients && ingredients.length > 0 && (
              <p className="mt-1 truncate text-sm text-[var(--color-text-secondary)]">
                주요 성분: {ingredients.slice(0, 3).join(", ")}
                {ingredients.length > 3 && ` 외 ${ingredients.length - 3}개`}
              </p>
            )}
            <div className="mt-2 flex flex-wrap gap-1.5">
              {source === "official" ? (
                <Badge variant="default" dot>
                  공개 데이터 기반
                </Badge>
              ) : (
                <Badge variant="unknown" dot>
                  사용자 입력
                </Badge>
              )}
              {updatedAt && (
                <Badge variant="default">갱신일 {updatedAt}</Badge>
              )}
              {isShared !== undefined && (
                isShared ? (
                  <Badge variant="shared" dot>공유됨</Badge>
                ) : (
                  <Badge variant="private" dot>비공개</Badge>
                )
              )}
            </div>
          </div>
          <svg
            className="h-5 w-5 flex-shrink-0 text-[var(--color-text-tertiary)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </CardContent>
    </Card>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
