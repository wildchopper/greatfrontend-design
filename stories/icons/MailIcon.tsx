import type { ComponentPropsWithoutRef } from 'react'

export default function MailIcon(props: ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      width="17"
      height="15"
      viewBox="0 0 17 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M0.833333 0H15.8333C16.2936 0 16.6667 0.3731 16.6667 0.833333V14.1667C16.6667 14.6269 16.2936 15 15.8333 15H0.833333C0.3731 15 0 14.6269 0 14.1667V0.833333C0 0.3731 0.3731 0 0.833333 0ZM15 3.5316L8.39317 9.44833L1.66667 3.51328V13.3333H15V3.5316ZM2.09288 1.66667L8.38492 7.21833L14.5842 1.66667H2.09288Z"
        fill="currentColor"
      />
    </svg>
  )
}
