function ArcDecoration() {
  return (
    <svg className="absolute right-0 top-0 w-[240px] h-[240px] pointer-events-none" viewBox="0 0 240 240" fill="none">
      <circle cx="240" cy="0" r="75" stroke="#d4af37" strokeWidth="0.5" strokeOpacity="0.08" />
      <circle cx="240" cy="0" r="105" stroke="#d4af37" strokeWidth="0.35" strokeOpacity="0.07" />
      <circle cx="240" cy="0" r="140" stroke="#d4af37" strokeWidth="0.3" strokeOpacity="0.06" />
      <circle cx="240" cy="0" r="180" stroke="#d4af37" strokeWidth="0.25" strokeOpacity="0.05" />
      <line x1="240" y1="0" x2="115" y2="125" stroke="#d4af37" strokeWidth="0.3" strokeOpacity="0.06" />
      <line x1="240" y1="0" x2="185" y2="138" stroke="#d4af37" strokeWidth="0.3" strokeOpacity="0.06" />
      <line x1="240" y1="0" x2="220" y2="148" stroke="#d4af37" strokeWidth="0.3" strokeOpacity="0.05" />
    </svg>
  );
}

function BarcodeStrip() {
  const bars = [1, 2, 1, 3, 1, 1, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2, 1, 3];
  return (
    <div className="flex gap-[1.5px] h-[28px] items-end shrink-0">
      {bars.map((w, i) => (
        <div
          key={i}
          className="bg-white rounded-[0.5px]"
          style={{ width: `${w * 1.5}px`, height: i % 3 === 0 ? "28px" : "22px" }}
        />
      ))}
    </div>
  );
}

export default function IAMNOTAPAGENUMBER105() {
  return (
    <div
      className="relative size-full overflow-hidden"
      data-name="P92 Back Cover"
      style={{ background: "linear-gradient(155deg, #0c1b38 0%, #16264d 38%, #1b2f5e 62%, #0e1d3c 100%)" }}
    >
      <ArcDecoration />
      {/* Diagonal sheen overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(120deg, transparent 60%, rgba(255,255,255,0.012) 74%, transparent 84%)" }}
      />

      {/* Zone 1 — Identity strip */}
      <div className="absolute left-0 top-0 w-full flex flex-col items-center pt-[8px]">
        <p className="font-['Public_Sans:Bold',sans-serif] text-[6.5px] tracking-[3.5px] uppercase text-[#d4af37] text-center">
          NATIONAL AI OPERATING SYSTEM
        </p>
        <div className="mt-[6px] w-[340px] h-[0.5px]" style={{ background: "rgba(212,175,55,0.6)" }} />
      </div>

      {/* Zone 2 — Hero quote */}
      <div className="absolute left-[40px] top-[44px] w-[340px]">
        <p
          className="absolute font-['Inria_Serif:Italic',sans-serif] italic text-[#d4af37] leading-none select-none pointer-events-none"
          style={{ fontSize: "72px", top: "-4px", left: "-4px", opacity: 0.13 }}
        >
          &ldquo;
        </p>
        <p className="font-['Inria_Serif:Italic',sans-serif] italic text-[14px] leading-[20px] text-[#e8d5a3] text-justify pt-[14px] px-[8px]">
          The countries that build this well will not simply automate tasks faster. They will improve their ability
          to interpret complexity across time &mdash; and that may become one of the most important forms of institutional
          strength in the AI era.
        </p>
        <div className="flex items-center gap-[8px] mt-[10px] px-[8px]">
          <div className="flex-1 h-[0.5px]" style={{ background: "rgba(212,175,55,0.45)" }} />
          <p className="font-['Public_Sans:Regular',sans-serif] text-[6.5px] tracking-[2px] uppercase text-[#a8a8a8] whitespace-nowrap">
            From Chapter 11
          </p>
          <div className="flex-1 h-[0.5px]" style={{ background: "rgba(212,175,55,0.45)" }} />
        </div>
      </div>

      {/* Zone 3 — Two-column content */}
      <div className="absolute left-[36px] top-[196px] w-[348px]">
        <div className="h-[0.5px] w-full mb-[1.5px]" style={{ background: "rgba(212,175,55,0.8)" }} />
        <div className="h-[0.5px] w-full mb-[10px]" style={{ background: "rgba(212,175,55,0.35)" }} />
        <div className="flex gap-[12px]">
          {/* Left column */}
          <div className="flex flex-col gap-[14px]" style={{ width: "164px" }}>
            <div>
              <div className="h-[2px] w-full bg-[#d4af37] mb-[4px]" />
              <p className="font-['Public_Sans:Bold',sans-serif] text-[10.5px] leading-[13px] text-[#ddd0b0] mb-[3px]">
                The Year of AI
              </p>
              <p className="font-['Inria_Serif:Regular',sans-serif] text-[8px] leading-[12px] text-[#8aaabf] text-justify">
                Saudi Arabia&apos;s Year of AI is pushing every government entity to move faster. The question is not
                whether to adopt AI, but how to do it in a way that strengthens the institution rather than fragments it.
              </p>
            </div>
            <div>
              <div className="h-[2px] w-full bg-[#d4af37] mb-[4px]" />
              <p className="font-['Public_Sans:Bold',sans-serif] text-[10.5px] leading-[13px] text-[#ddd0b0] mb-[3px]">
                The Hidden Risk
              </p>
              <p className="font-['Inria_Serif:Regular',sans-serif] text-[8px] leading-[12px] text-[#8aaabf] text-justify">
                When AI is adopted as separate tools and vendor solutions, the result is intelligent silos: systems
                that perform well within their own boundaries but remain blind to the wider enterprise context.
              </p>
            </div>
          </div>
          {/* Right column */}
          <div className="flex flex-col gap-[14px]" style={{ width: "164px" }}>
            <div>
              <div className="h-[2px] w-full bg-[#d4af37] mb-[4px]" />
              <p className="font-['Public_Sans:Bold',sans-serif] text-[10.5px] leading-[13px] text-[#ddd0b0] mb-[3px]">
                A Practical Approach
              </p>
              <p className="font-['Inria_Serif:Regular',sans-serif] text-[8px] leading-[12px] text-[#8aaabf] text-justify">
                The answer is not to pause current efforts, but to widen the frame: treat AI as an
                operating-model transformation. This makes missing work visible &mdash; the shared context that
                allows solutions to build on one another.
              </p>
            </div>
            <div>
              <div className="h-[2px] w-full bg-[#d4af37] mb-[4px]" />
              <p className="font-['Public_Sans:Bold',sans-serif] text-[10.5px] leading-[13px] text-[#ddd0b0] mb-[3px]">
                The Decade Ahead
              </p>
              <p className="font-['Inria_Serif:Regular',sans-serif] text-[8px] leading-[12px] text-[#8aaabf] text-justify">
                Early operating choices compound. The book presents a disciplined extrapolation of what a decade
                of coherent, governed intelligence may enable &mdash; and why the window for early advantage is narrower
                than it appears.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Zone 4 — Callout box */}
      <div
        className="absolute left-[36px] top-[432px] w-[348px] px-[12px] py-[9px]"
        style={{ borderLeft: "3px solid #d4af37", background: "rgba(212,175,55,0.05)" }}
      >
        <p className="font-['Inria_Serif:Italic',sans-serif] italic text-[8px] leading-[13px] text-[#c5b888] text-justify">
          This is not a book about AI tools. It is a book about what governments need to build so that AI tools
          become a source of coherent, lasting national capability &mdash; rather than a new layer of fragmentation.
        </p>
      </div>

      {/* Zone 5 — Author strip */}
      <div
        className="absolute left-0 top-[510px] w-full bottom-0 flex items-end"
        style={{ borderTop: "0.5px solid rgba(212,175,55,0.22)", background: "rgba(4,10,22,0.65)" }}
      >
        <div className="flex items-end justify-between w-full px-[36px] py-[7px]">
          <div className="flex-1 pr-[14px]">
            <p className="font-['Public_Sans:Bold',sans-serif] text-[6px] tracking-[2px] uppercase text-[#d4af37] mb-[3px]">
              ABOUT THE AUTHOR
            </p>
            <p className="font-['Inria_Serif:Regular',sans-serif] text-[6.5px] leading-[9.5px] text-[#7a9ab4]">
              Mosab Sayyed is a national transformation architect with three decades bridging strategy and execution
              across the public and private sectors &mdash; spanning telecoms and software across the US, Middle East, and
              Africa; operations across 20+ countries; and a decade inside Saudi Arabia&apos;s Vision 2030 at PwC and
              McKinsey. In 2023, he founded AI Twin Tech to restructure national transformation through AI.
            </p>
          </div>
          <div className="shrink-0 flex flex-col items-center gap-[3px]">
            <BarcodeStrip />
            <p className="font-['Public_Sans:Regular',sans-serif] text-[4.5px] tracking-[-0.2px] text-[rgba(255,255,255,0.35)]">
              978-0-82-41627-0
            </p>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-1px] pointer-events-none" />
    </div>
  );
}
