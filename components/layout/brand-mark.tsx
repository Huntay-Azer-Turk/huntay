import type { SVGProps } from "react";

/** Logo işareti: yükselen iki yapı ve aralarındaki parça birlikte "H" oluşturur. Renkler temadan gelir. */
export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="153 128 206 256" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M153 214L205 185V355L153 384zM307 157L359 128V355L307 384z" />
      <path className="fill-accent" d="M219 250L293 208.5V271.5L219 313z" />
    </svg>
  );
}
