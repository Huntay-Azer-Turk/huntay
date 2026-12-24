import type { SVGProps } from "react";

/** Logo işareti: iki kulesi, yolu ve halatıyla "H" harfi olan Boğaz köprüsü. Renkler temadan gelir. */
export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="60 108 392 296" aria-hidden="true" {...props}>
      <path
        className="fill-none stroke-accent"
        strokeWidth={26}
        d="M60 258C124 258 164 198 176 116C190 182 216 212 256 212S322 182 336 116C348 198 388 258 452 258"
      />
      <path fill="currentColor" d="M150 108h52v160h108V108h52v296h-52V312H202v92h-52z" />
    </svg>
  );
}
