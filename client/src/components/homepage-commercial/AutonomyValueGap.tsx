export default function AutonomyValueGap() {
  return (
    <div>
      <svg
        className="block h-auto w-full"
        viewBox="0 0 640 370"
        role="img"
        aria-labelledby="autonomy-gap-title autonomy-gap-description"
        preserveAspectRatio="xMidYMid meet"
      >
        <title id="autonomy-gap-title">Autonomy Value Gap conceptual illustration</title>
        <desc id="autonomy-gap-description">
          A conceptual chart showing potential AI value rising as AI capability increases, restricted business authority remaining lower, and enforceable delegated authority narrowing the gap. The shaded area represents unrealised commercial potential.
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
          d="M56 284 C168 273 220 220 300 174 C390 130 489 82 610 44 L610 235 C489 239 390 244 300 249 C220 263 165 277 56 284 Z"
          fill="#c99b42"
          fillOpacity=".16"
        />

        <g fill="none" strokeLinecap="round">
          <path
            d="M56 284 C168 273 220 220 300 174 C390 130 489 82 610 44"
            stroke="#172b3d"
            strokeWidth="3.5"
          />
          <path
            d="M56 284 C165 277 220 263 300 249 C390 244 489 239 610 235"
            stroke="#858b88"
            strokeWidth="3.5"
          />
          <path
            d="M56 284 C165 276 220 243 300 216 C390 192 489 166 610 141"
            stroke="#ad7e28"
            strokeWidth="3"
            strokeDasharray="9 8"
          />
        </g>

        <g
          fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
          fontSize="17"
          fontWeight="600"
          letterSpacing="-.015em"
          paintOrder="stroke"
          stroke="#f3f4ef"
          strokeWidth="5"
          strokeLinejoin="round"
        >
          <text x="414" y="82" fill="#172b3d">Potential AI value</text>
          <text x="350" y="185" fill="#8b671f">With enforceable authority</text>
          <text x="270" y="274" fill="#737a77">Restricted business authority</text>
        </g>

        <g textAnchor="middle" fontFamily="ui-sans-serif, system-ui, sans-serif">
          <rect x="380" y="196" width="220" height="40" rx="2" fill="#f3f4ef" fillOpacity=".94" />
          <text x="490" y="213" fill="#705820" fontSize="17" fontWeight="650" letterSpacing="-.03em">
            Autonomy Value Gap
          </text>
          <text x="490" y="229" fill="#736d5d" fontSize="12">
            Unrealised commercial potential
          </text>
        </g>

        <g stroke="#263029" strokeOpacity=".55" strokeWidth="1.25">
          <path d="M56 32V284H610" fill="none" />
        </g>

        <g fill="#4f5a53" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontSize="15" letterSpacing="-.005em">
          <text x="56" y="307" textAnchor="middle">Low</text>
          <text x="610" y="307" textAnchor="middle">High</text>
          <text x="333" y="347" textAnchor="middle">Increasing AI capability</text>
          <text transform="translate(20 158) rotate(-90)" textAnchor="middle">Business value</text>
        </g>
      </svg>

      <ul
        className="mt-2 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#263029]/10 px-2 pt-4 text-xs leading-5 text-[#465149] sm:gap-x-9 sm:px-4 sm:text-sm"
        aria-label="Chart legend"
      >
        <li className="flex items-center gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 28 8" className="h-2 w-7 shrink-0">
            <path d="M1 4H27" fill="none" stroke="#172b3d" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span>Potential AI value</span>
        </li>
        <li className="flex items-center gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 28 8" className="h-2 w-7 shrink-0">
            <path d="M1 4H27" fill="none" stroke="#ad7e28" strokeWidth="3" strokeDasharray="5 4" strokeLinecap="round" />
          </svg>
          <span>With enforceable authority</span>
        </li>
        <li className="flex items-center gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 28 8" className="h-2 w-7 shrink-0">
            <path d="M1 4H27" fill="none" stroke="#858b88" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span>Restricted business authority</span>
        </li>
      </ul>
    </div>
  );
}
