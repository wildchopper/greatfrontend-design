import type { ComponentPropsWithoutRef } from 'react'

export default function CreditCardIcon(props: ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      width="14"
      height="13"
      viewBox="0 0 14 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M0 0.694444C0 0.310917 0.310917 0 0.694445 0H13.1944C13.578 0 13.8889 0.310917 13.8889 0.694444V11.8056C13.8889 12.1891 13.578 12.5 13.1944 12.5H0.694445C0.310917 12.5 0 12.1891 0 11.8056V0.694444ZM1.38889 11.1111H12.5V4.16667H1.38889V11.1111ZM6.25 6.94444H2.77778V9.72222H6.25V6.94444Z"
        fill="currentColor"
      />
    </svg>
  )
}
