// 약국 스타일 아이콘/일러스트 컴포넌트

interface IconProps {
  className?: string;
  size?: number;
}

// 알약 아이콘 (큰 일러스트용)
export function PillIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      <ellipse cx="24" cy="24" rx="20" ry="10" fill="#E0F7F4" />
      <path
        d="M14 18C14 12.477 18.477 8 24 8C29.523 8 34 12.477 34 18V30C34 35.523 29.523 40 24 40C18.477 40 14 35.523 14 30V18Z"
        fill="#25C9B8"
      />
      <path
        d="M14 24H34V30C34 35.523 29.523 40 24 40C18.477 40 14 35.523 14 30V24Z"
        fill="#1FB3A4"
      />
      <ellipse cx="24" cy="18" rx="6" ry="3" fill="white" fillOpacity="0.3" />
    </svg>
  );
}

// 캡슐 아이콘
export function CapsuleIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      <rect
        x="8"
        y="16"
        width="32"
        height="16"
        rx="8"
        fill="#25C9B8"
        transform="rotate(-45 24 24)"
      />
      <path
        d="M13.17 29.17L24 18.34L29.66 24L18.83 34.83C16.1 37.56 11.44 36.9 13.17 29.17Z"
        fill="#1FB3A4"
      />
      <rect
        x="16"
        y="16"
        width="16"
        height="16"
        rx="8"
        fill="#F97316"
        transform="rotate(-45 24 24)"
      />
    </svg>
  );
}

// 약병 아이콘
export function MedicineBottleIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      {/* 뚜껑 */}
      <rect x="16" y="6" width="16" height="6" rx="2" fill="#6B7280" />
      {/* 병 몸체 */}
      <path
        d="M12 14H36V38C36 41.3137 33.3137 44 30 44H18C14.6863 44 12 41.3137 12 38V14Z"
        fill="#25C9B8"
      />
      {/* 라벨 */}
      <rect x="14" y="22" width="20" height="14" rx="2" fill="white" />
      {/* 라벨 텍스트 라인 */}
      <rect x="17" y="26" width="14" height="2" rx="1" fill="#E5E7EB" />
      <rect x="17" y="30" width="10" height="2" rx="1" fill="#E5E7EB" />
      {/* 하이라이트 */}
      <rect
        x="14"
        y="14"
        width="4"
        height="6"
        fill="white"
        fillOpacity="0.3"
      />
    </svg>
  );
}

// 돋보기 + 알약 (검색 아이콘)
export function DrugSearchIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      {/* 돋보기 */}
      <circle
        cx="20"
        cy="20"
        r="12"
        stroke="#25C9B8"
        strokeWidth="4"
        fill="#E0F7F4"
      />
      <line
        x1="29"
        y1="29"
        x2="40"
        y2="40"
        stroke="#25C9B8"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* 알약 (돋보기 안) */}
      <ellipse cx="20" cy="20" rx="5" ry="3" fill="#25C9B8" />
      <rect x="18" y="17" width="4" height="6" rx="2" fill="#1FB3A4" />
    </svg>
  );
}

// 가족 + 보호 아이콘
export function FamilyProtectIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      {/* 방패 */}
      <path
        d="M24 4L6 12V22C6 33.05 13.74 43.22 24 46C34.26 43.22 42 33.05 42 22V12L24 4Z"
        fill="#E0F7F4"
        stroke="#25C9B8"
        strokeWidth="2"
      />
      {/* 사람들 */}
      <circle cx="24" cy="18" r="4" fill="#25C9B8" />
      <circle cx="16" cy="22" r="3" fill="#1FB3A4" />
      <circle cx="32" cy="22" r="3" fill="#1FB3A4" />
      {/* 하트 */}
      <path
        d="M24 32L21.5 29.5C18.6 26.9 16.5 25 16.5 22.75C16.5 21 18 19.5 19.75 19.5C20.75 19.5 21.71 20 22.34 20.78L24 22.84L25.66 20.78C26.29 20 27.25 19.5 28.25 19.5C30 19.5 31.5 21 31.5 22.75C31.5 25 29.4 26.9 26.5 29.5L24 32Z"
        fill="#F97316"
      />
    </svg>
  );
}

// 체크리스트 + 약 아이콘
export function DrugCheckIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      {/* 클립보드 */}
      <rect x="8" y="8" width="32" height="36" rx="4" fill="#E0F7F4" />
      <rect x="16" y="4" width="16" height="8" rx="2" fill="#25C9B8" />
      {/* 체크라인들 */}
      <rect x="14" y="18" width="10" height="3" rx="1.5" fill="#9CA3AF" />
      <rect x="14" y="26" width="14" height="3" rx="1.5" fill="#9CA3AF" />
      <rect x="14" y="34" width="8" height="3" rx="1.5" fill="#9CA3AF" />
      {/* 체크 마크 */}
      <circle cx="34" cy="19" r="6" fill="#25C9B8" />
      <path
        d="M31 19L33 21L37 17"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// 히어로 일러스트 - 큰 알약과 돋보기
export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      className={className}
    >
      {/* 배경 원들 */}
      <circle cx="100" cy="80" r="70" fill="#E0F7F4" fillOpacity="0.5" />
      <circle cx="140" cy="60" r="30" fill="#E0F7F4" fillOpacity="0.3" />
      <circle cx="50" cy="100" r="25" fill="#E0F7F4" fillOpacity="0.3" />

      {/* 큰 캡슐 */}
      <g transform="translate(60, 40) rotate(-30)">
        <rect x="0" y="0" width="80" height="40" rx="20" fill="#25C9B8" />
        <rect x="40" y="0" width="40" height="40" rx="20" fill="#F97316" />
        <ellipse cx="15" cy="12" rx="8" ry="5" fill="white" fillOpacity="0.3" />
      </g>

      {/* 작은 알약들 */}
      <circle cx="45" cy="50" r="12" fill="#FFB74D" />
      <circle cx="45" cy="50" r="6" fill="#FF9800" />
      
      <circle cx="155" cy="100" r="10" fill="#81C784" />
      <ellipse cx="155" cy="97" rx="4" ry="3" fill="white" fillOpacity="0.4" />

      {/* 돋보기 */}
      <g transform="translate(120, 90)">
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="#6B7280"
          strokeWidth="6"
          fill="white"
          fillOpacity="0.8"
        />
        <line
          x1="34"
          y1="34"
          x2="50"
          y2="50"
          stroke="#6B7280"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* 돋보기 안 반사광 */}
        <path
          d="M12 14C14 10 18 8 22 9"
          stroke="#E5E7EB"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* 플러스 기호들 (의료 느낌) */}
      <g fill="#25C9B8" fillOpacity="0.6">
        <rect x="25" y="125" width="12" height="4" rx="2" />
        <rect x="29" y="121" width="4" height="12" rx="2" />
        
        <rect x="170" cy="30" width="10" height="3" rx="1.5" />
        <rect x="173.5" y="26.5" width="3" height="10" rx="1.5" />
      </g>
    </svg>
  );
}

// 빈 상태용 일러스트
export function EmptyMedsIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" fill="none" className={className}>
      {/* 배경 */}
      <circle cx="60" cy="50" r="40" fill="#F3F4F6" />
      
      {/* 약병 */}
      <rect x="45" y="25" width="30" height="8" rx="2" fill="#D1D5DB" />
      <path
        d="M40 35H80V65C80 71.627 74.627 77 68 77H52C45.373 77 40 71.627 40 65V35Z"
        fill="#E5E7EB"
      />
      
      {/* 물음표 */}
      <path
        d="M55 48C55 44.686 57.686 42 61 42C64.314 42 67 44.686 67 48C67 50.5 65.5 52.5 63 53.5V56"
        stroke="#9CA3AF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="63" cy="62" r="2" fill="#9CA3AF" />
    </svg>
  );
}
