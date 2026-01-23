import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function VerifyRequestPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">
              이메일을 확인하세요
            </h1>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              로그인 링크가 이메일로 전송되었어요.
              <br />
              받은편지함을 확인해주세요.
            </p>
            <p className="mt-4 text-xs text-[var(--color-text-tertiary)]">
              이메일이 도착하지 않았나요?
              <br />
              스팸함을 확인하거나 다시 시도하세요.
            </p>
            <Button variant="outline" asChild className="mt-6 w-full">
              <Link href="/auth/login">다시 시도</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
