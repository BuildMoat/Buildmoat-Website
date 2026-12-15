export default function AutonomyValueGap() {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[.12em] text-[#59635d] sm:text-[10px]">
        <span>↑ Business value</span>
        <span className="text-right">Increasing AI capability →</span>
      </div>
      <svg
        className="block h-auto w-full"
        viewBox="0 0 640 340"
        role="img"
        aria-labelledby="autonomy-gap-title autonomy-gap-description"
        preserveAspectRatio="xMidYMid meet"
      >
        <title id="autonomy-gap-title">Autonomy Value Gap conceptual graph</title>
        <desc id="autonomy-gap-description">
          As AI capability increases, potential commercial value rises. Restricted business authority leaves more value unrealised. Enforceable delegated authority narrows, but does not eliminate, the gap.
        </desc>

        <g stroke="#263029" strokeOpacity=".09" strokeWidth="1">
          <path d="M56 50H610" />
          <path d="M56 108H610" />
          <path d="M56 166H610" />
          <path d="M56 224H610" />
          <path d="M166 32V284" />
          <path d="M277 32V284" />
          <path d="M388 32V284" />
          <path d="M499 32V284" />
        </g>

        <path
          d="M56 252 C168 246 220 213 300 174 C390 130 489 82 610 44 L610 235 C489 239 390 244 300 249 C220 256 165 263 56 266 Z"
          fill="#c99b42"
          fillOpacity=".16"
        />

        <g fill="none" strokeLinecap="round">
          <path
            d="M56 252 C168 246 220 213 300 174 C390 130 489 82 610 44"
            stroke="#172b3d"
            strokeWidth="3.5"
          />
          <path
            d="M56 266 C165 263 220 256 300 249 C390 244 489 239 610 235"
            stroke="#858b88"
            strokeWidth="3.5"
          />
          <path
            d="M56 259 C165 255 220 237 300 216 C390 192 489 166 610 141"
            stroke="#ad7e28"
            strokeWidth="3"
            strokeDasharray="9 8"
          />
        </g>

        <g>
          <rect x="348" y="128" width="211" height="36" fill="#f3f4ef" fillOpacity=".94" />
          <text x="358" y="152" fill="#705820" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="19" fontWeight="650" letterSpacing="-.02em">
            Autonomy Value Gap
          </text>
        </g>

        <g stroke="#263029" strokeOpacity=".55" strokeWidth="1.25">
          <path d="M56 32V284H610" fill="none" />
        </g>
      </svg>

      <p className="mt-2 flex items-center gap-2 text-xs leading-5 text-[#6a746b]">
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-[#c99b42]/60" />
        Unrealised commercial potential
      </p>

      <ul className="mt-4 grid gap-3 border-t border-[#263029]/10 pt-4 text-xs leading-5 text-[#4f5a53] sm:grid-cols-3 sm:gap-4">
        <li className="flex items-start gap-2">
          <span aria-hidden="true" className="mt-2 h-0.5 w-5 shrink-0 bg-[#172b3d]" />
          <span><strong className="font-semibold text-[#172b3d]">Potential AI value</strong><br />Commercial potential enabled by AI capability.</span>
        </li>
        <li className="flex items-start gap-2">
          <span aria-hidden="true" className="mt-2 h-0.5 w-5 shrink-0 bg-[#858b88]" />
          <span><strong className="font-semibold text-[#626966]">Restricted business authority</strong><br />Value when permitted activities remain restricted.</span>
        </li>
        <li className="flex items-start gap-2">
          <span aria-hidden="true" className="mt-[7px] w-5 shrink-0 border-t-2 border-dashed border-[#ad7e28]" />
          <span><strong className="font-semibold text-[#8b671f]">With enforceable authority</strong><br />More value through confident, enforceable delegation.</span>
        </li>
      </ul>
    </div>
  );
}
