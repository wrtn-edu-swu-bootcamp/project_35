import { cn } from "@/lib/utils";

interface SafetyNoticeProps {
  className?: string;
  variant?: "default" | "compact";
}

export function SafetyNotice({ className, variant = "default" }: SafetyNoticeProps) {
  if (variant === "compact") {
    return (
      <p
        className={cn(
          "text-xs text-[var(--color-text-tertiary)]",
          className
        )}
      >
        본 서비스는 의료 조언이 아닌 참고 정보예요. 복용/구매 전 약사·의사와 상담하세요.
      </p>
    );
  }

  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--color-border)] bg-[var(--color-divider)] p-3",
        className
      )}
    >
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
        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
          본 서비스는 의료 조언이 아닌 참고 정보예요. 복용/구매 전 약사·의사와 상담하세요.
        </p>
      </div>
    </div>
  );
}
