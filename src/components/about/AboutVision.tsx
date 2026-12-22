import { VISION_DATA } from '../../data/aboutData';
import { RevealOnScroll } from '../RevealOnScroll';

export function AboutVision() {
  return (
    <section
      id="our-vision"
      aria-labelledby="vision-heading"
      className="relative w-full scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#063B5F] via-[#084B78] to-[#0E6DAA] py-16 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle architectural grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Vision Narrative */}
          <div className="lg:col-span-7">
            <RevealOnScroll direction="up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FC8E31]/35 bg-[#063554]/70 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-[#FC8E31] uppercase sm:text-xs">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FC8E31]" />
                <span>{VISION_DATA.label}</span>
              </div>

              <h2
                id="vision-heading"
                className="mt-5 font-heading text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-white sm:text-[40px] lg:text-[48px] xl:text-[52px]"
              >
                {VISION_DATA.headingPrefix}{' '}
                <span className="text-[#FC8E31]">{VISION_DATA.headingHighlight}</span>{' '}
                {VISION_DATA.headingSuffix}
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-white/88 sm:mt-8 sm:space-y-5 sm:text-[17px]">
                {VISION_DATA.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-white/15 pt-6 sm:mt-10 sm:pt-8">
                <p className="font-heading text-xl leading-[1.35] font-extrabold tracking-tight sm:text-3xl lg:text-[34px]">
                  {VISION_DATA.concludingLines.map((line) => (
                    <span
                      key={line.text}
                      className={`block ${line.highlight ? 'text-[#FC8E31]' : 'text-white'}`}
                    >
                      {line.text}
                    </span>
                  ))}
                </p>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right: Geographically Accurate India Outline with Maharashtra Starting Point */}
          <div className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none">
            <RevealOnScroll direction="scale" delayMs={120}>
              <div className="rounded-2xl border border-white/15 bg-[#06395B]/80 p-4 shadow-[0_20px_50px_rgba(4,28,46,0.35)] sm:p-6 lg:p-7">
                <svg
                  viewBox="0 0 360 390"
                  className="mx-auto h-auto w-full max-w-[300px] sm:max-w-[340px]"
                  role="img"
                  aria-label="Map of India showing Maharashtra as SaarthiMitra's active starting point and planned future expansion corridors across India"
                >
                  {/* Geographically accurate simplified outline of India */}
                  <path
                    d="M132 22 L152 18 L174 28 L184 48 L172 64 L190 76 L208 86 L232 98 L266 106 L284 98 L302 106 L326 114 L334 128 L316 142 L318 164 L302 178 L294 158 L280 154 L274 168 L260 156 L248 164 L250 184 L238 202 L222 214 L208 234 L192 254 L176 284 L168 312 L156 346 L146 370 L134 362 L124 334 L112 302 L104 274 L92 246 L86 218 L72 204 L48 196 L34 178 L46 164 L36 148 L56 138 L74 134 L82 114 L104 98 L112 76 L108 54 L120 34 Z"
                    fill="#0E6DAA"
                    fillOpacity="0.45"
                    stroke="rgba(255,255,255,0.38)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />

                  {/* Maharashtra Region Highlight (Starting Point) */}
                  <path
                    d="M86 202 L118 196 L146 200 L166 212 L154 234 L126 244 L102 252 L90 236 Z"
                    fill="rgba(252,142,49,0.28)"
                    stroke="#FC8E31"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />

                  {/* Planned Future Expansion Route Lines (Dashed, subtle) */}
                  <g
                    fill="none"
                    stroke="rgba(255,255,255,0.6)"
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                    className="animate-route-flow"
                  >
                    <path d="M108 240 Q120 175 136 112" />
                    <path d="M108 240 Q82 205 62 176" />
                    <path d="M108 240 Q176 212 244 188" />
                    <path d="M108 240 Q124 282 138 314" />
                    <path d="M108 240 Q152 278 172 306" />
                  </g>

                  {/* Planned Future Hub Markers */}
                  {[
                    { cx: 136, cy: 112, label: 'North' },
                    { cx: 62, cy: 176, label: 'West' },
                    { cx: 244, cy: 188, label: 'East' },
                    { cx: 138, cy: 314, label: 'South' },
                  ].map((hub) => (
                    <circle
                      key={hub.label}
                      cx={hub.cx}
                      cy={hub.cy}
                      r="4"
                      fill="#084B78"
                      stroke="rgba(255,255,255,0.8)"
                      strokeWidth="1.5"
                    />
                  ))}

                  {/* Active Starting Point: Kolhapur-Sangli, Maharashtra */}
                  <g>
                    <circle
                      cx="108"
                      cy="240"
                      r="12"
                      fill="#FC8E31"
                      className="animate-pin-pulse"
                      style={{ transformOrigin: '108px 240px' }}
                    />
                    <circle
                      cx="108"
                      cy="240"
                      r="6"
                      fill="#FC8E31"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  </g>

                  {/* Annotation Label */}
                  <g transform="translate(122, 232)">
                    <rect
                      x="0"
                      y="-11"
                      width="134"
                      height="22"
                      rx="5"
                      fill="#052E4A"
                      stroke="#FC8E31"
                      strokeOpacity="0.8"
                      strokeWidth="1"
                    />
                    <text
                      x="9"
                      y="4"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="Inter, sans-serif"
                    >
                      Maharashtra (Origin)
                    </text>
                  </g>
                </svg>

                {/* Clear Distinction Legend: Current vs Future */}
                <div className="mt-4 space-y-2 border-t border-white/15 pt-4 text-xs text-white/90 sm:mt-5 sm:space-y-2.5">
                  <div className="flex items-start gap-2.5 sm:items-center">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-block h-3 w-3 shrink-0 rounded-full border-2 border-white bg-[#FC8E31] sm:mt-0"
                    />
                    <span className="font-medium leading-snug">{VISION_DATA.stageLegend.current}</span>
                  </div>
                  <div className="flex items-start gap-2.5 sm:items-center">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-block h-3 w-3 shrink-0 rounded-full border border-white/75 bg-[#084B78] sm:mt-0"
                    />
                    <span className="leading-snug text-white/75">{VISION_DATA.stageLegend.planned}</span>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
