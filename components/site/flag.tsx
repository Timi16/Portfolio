import type { Region } from "@/lib/content"

export function Flag({ region }: { region: Region }) {
  if (region === "ng")
    return (
      <svg viewBox="0 0 30 20" className="h-[11px] w-[16px] rounded-[1.5px] ring-1 ring-black/5" aria-hidden>
        <rect width="10" height="20" fill="#008753" />
        <rect x="10" width="10" height="20" fill="#fff" />
        <rect x="20" width="10" height="20" fill="#008753" />
      </svg>
    )
  if (region === "ke")
    return (
      <svg viewBox="0 0 30 20" className="h-[11px] w-[16px] rounded-[1.5px] ring-1 ring-black/5" aria-hidden>
        <rect width="30" height="20" fill="#fff" />
        <rect width="30" height="5.6" fill="#000" />
        <rect y="7.2" width="30" height="5.6" fill="#BB0000" />
        <rect y="14.4" width="30" height="5.6" fill="#006600" />
        <ellipse cx="15" cy="10" rx="3.4" ry="7" fill="#BB0000" stroke="#000" strokeWidth="0.8" />
      </svg>
    )
  return (
    <svg viewBox="0 0 16 16" className="h-[12px] w-[12px] text-dim" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="8" cy="8" r="6.4" />
      <path d="M1.6 8h12.8M8 1.6c2 2 2.6 4.2 2.6 6.4S10 12.4 8 14.4C6 12.4 5.4 10.2 5.4 8S6 3.6 8 1.6Z" />
    </svg>
  )
}
