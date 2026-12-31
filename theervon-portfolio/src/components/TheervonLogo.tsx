export default function TheervonLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left wing of the split-T mark matching the mascot hoodie */}
      <path d="M5 9L17 9L17 17L10 17L5 9Z" fill="currentColor" />
      {/* Right wing + angled stem */}
      <path d="M20 9L35 9L30 17L23 17L23 30L15 35L15 17L20 9Z" fill="#2E6BFF" />
      <path d="M20 9L35 9L30 17L20 17V9Z" fill="currentColor" opacity="0.92" />
    </svg>
  );
}
