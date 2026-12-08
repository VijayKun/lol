import type { SVGProps } from 'react'

export function Logo({ className = '', size = 32, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="currentColor" stopOpacity={0.9} />
          <stop offset="100%" stopColor="currentColor" stopOpacity={0.6} />
        </linearGradient>
        <filter id="logoGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect
        width="32"
        height="32"
        rx="8"
        fill="url(#logoGradient)"
        filter="url(#logoGlow)"
      />

      <path
        d="M8 16C8 11.5817 11.5817 8 16 8C17.232 8 18.385 8.28162 19.376 8.77641L19.5 8.83411L19.5 10.5L17.5 10.5C16.9477 10.5 16.5 10.9477 16.5 11.5V14H22C22.8284 14 23.5 14.6716 23.5 15.5C23.5 16.3284 22.8284 17 22 17H16.5V19.5C16.5 20.0523 16.9477 20.5 17.5 20.5L19.5 20.5L19.5 22.1659C18.509 22.6607 17.356 22.9423 16 22.9423C11.5817 22.9423 8 19.3606 8 14.9423V16Z"
        fill="currentColor"
      />

      <circle cx="24" cy="8" r="3" fill="currentColor" opacity="0.8" />
      <circle cx="24" cy="8" r="1.5" fill="white" />
    </svg>
  )
}

export function LogoText({ className = '', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 140 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="textGradient" x1="0" y1="0" x2="140" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="currentColor" stopOpacity={1} />
          <stop offset="60%" stopColor="currentColor" stopOpacity={1} />
          <stop offset="100%" stopColor="currentColor" stopOpacity={0.6} />
        </linearGradient>
      </defs>

      <text
        x="0"
        y="24"
        fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Inter, system-ui, sans-serif"
        fontSize="24"
        fontWeight="600"
        fill="url(#textGradient)"
        letterSpacing="-0.02em"
      >
        <tspan fill="currentColor">studio</tspan>
        <tspan fill="currentColor" opacity="0.7">.rogor</tspan>
      </text>
    </svg>
  )
}

export function LogoMark({ className = '', size = 32, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="markGradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="currentColor" stopOpacity={0.9} />
          <stop offset="100%" stopColor="currentColor" stopOpacity={0.5} />
        </linearGradient>
        <filter id="markGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="32" height="32" rx="8" fill="url(#markGradient)" filter="url(#markGlow)" />

      <path
        d="M10 22V10C10 8.89543 10.8954 8 12 8H20C21.1046 8 22 8.89543 22 10V14"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M22 14C22 15.1046 21.1046 16 20 16H12C10.8954 16 10 15.1046 10 14"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="16" cy="16" r="2.5" fill="white" opacity="0.9" />
    </svg>
  )
}