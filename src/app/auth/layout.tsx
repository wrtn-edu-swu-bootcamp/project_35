export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 인증 페이지는 하단 탭 없이 표시
  return <>{children}</>;
}
