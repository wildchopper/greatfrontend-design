import type { ComponentPropsWithoutRef } from 'react'

export default function StarIcon(props: ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M7.92549 12.3333L3.02726 15.0751L4.12124 9.56937L0 5.75819L5.57433 5.09726L7.92549 0L10.2766 5.09726L15.8509 5.75819L11.7297 9.56937L12.8237 15.0751L7.92549 12.3333ZM7.92549 10.7417L10.8746 12.3924L10.2159 9.07757L12.6972 6.78292L9.34105 6.38496L7.92549 3.31599L6.5099 6.38496L3.15369 6.78292L5.63501 9.07757L4.97635 12.3924L7.92549 10.7417Z"
        fill="currentColor"
      />
    </svg>
  )
}
