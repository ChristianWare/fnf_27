// src/icons/Search/Search.tsx
import { SVGProps } from "react";

export default function Search(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox='0 0 24 24'
      width='1em'
      height='1em'
      fill='none'
      stroke='currentColor'
      strokeWidth={2}
      strokeLinecap='round'
      strokeLinejoin='round'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <circle cx={11} cy={11} r={7} />
      <path d='M20 20l-4-4' />
    </svg>
  );
}
