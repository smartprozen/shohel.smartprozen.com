export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="16" fill="#0b0f0d" />
      <path
        d="M40.5 21.5c-2.4-2.6-5.3-4-8.8-4-5.4 0-9.2 2.9-9.2 7.2 0 4.2 2.9 6.1 8.6 7.4 4.5 1 6.1 1.9 6.1 3.9 0 2.2-2 3.6-5.2 3.6-3.4 0-6-1.3-8.3-4l-3.9 4.7c2.9 3.6 7 5.4 12 5.4 6.3 0 10.6-3.1 10.6-7.9 0-4.4-2.8-6.4-8.7-7.7-4.4-1-6-1.8-6-3.6 0-1.9 1.8-3.1 4.5-3.1 2.6 0 4.8 1 6.7 3.1l3.6-4z"
        fill="#c7f36b"
      />
      <circle cx="49" cy="47" r="4" fill="#ff7a55" />
    </svg>
  );
}
