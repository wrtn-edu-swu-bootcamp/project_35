"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/common/top-bar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CreateFamilyPage() {
  const router = useRouter();
  const [groupName, setGroupName] = useState("");

  const handleCreate = () => {
    if (groupName.trim()) {
      // TODO: API 호출
      router.push("/family/invite");
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col">
      <TopBar title="가족 만들기" showBack />

      <div className="flex-1 px-4 py-6">
        {/* 그룹 이름 입력 */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]">
            그룹 이름
          </label>
          <Input
            placeholder="예: 우리 가족"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
          />
        </div>

        {/* 안내 */}
        <Card className="mb-6 border-dashed bg-[var(--color-divider)]">
          <CardContent className="p-4">
            <h3 className="mb-2 font-medium text-[var(--color-text-primary)]">
              가족 그룹이란?
            </h3>
            <ul className="space-y-2 text-xs text-[var(--color-text-secondary)]">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-primary)]" />
                가족 구성원을 초대하고, 약 정보를 선택적으로 공유할 수 있어요
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-primary)]" />
                공유는 항상 선택(Opt-in)이며, 언제든 철회할 수 있어요
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-primary)]" />
                병명/진단 정보는 공유되지 않아요
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* 하단 CTA */}
      <div className="sticky bottom-20 border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4">
        <Button
          className="w-full"
          size="lg"
          disabled={!groupName.trim()}
          onClick={handleCreate}
        >
          만들기
        </Button>
      </div>
    </div>
  );
}
