import cityIllustration from "./city-illustration.png";

export default function IAMNOTAPAGENUMBER042() {
  return (
    <div className="bg-gradient-to-b from-[#192a4e] from-[69.712%] relative size-full to-[#5375c0]" data-name="P40 P03-02">
      <div className="relative size-full">
        {/* Cyan vertical left bar */}
        <div className="absolute flex h-[352px] items-center justify-center left-[34px] top-[36px] w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties}>
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[352px]">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 352 1">
                  <line stroke="#00DAF3" style={{ stroke: "color(display-p3 0.0000 0.8549 0.9529)", strokeOpacity: "1" }} x2="352" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Text content */}
        <div className="absolute font-['Source_Sans_Pro:Regular',sans-serif] h-[290px] leading-[0] left-[40px] not-italic text-[#e3cb8b] text-[0px] text-justify top-[36px] w-[340px] whitespace-pre-wrap">
          <p className="font-['Source_Sans_Pro:Bold',sans-serif] leading-[16px] mb-0 text-[16px]">EXECUTIVE BRIEF</p>
          <p className="leading-[16px] mb-0 text-[10px]">&nbsp;</p>
          <p className="font-['Inria_Serif:Regular',sans-serif] leading-[13px] mb-0 text-[10px]">How does the operating model actually work once it leaves the whiteboard?</p>
          <p className="leading-[16px] mb-0 text-[10px]">&nbsp;</p>
          <p className="font-['Inria_Serif:Regular',sans-serif] leading-[13px] mb-0 text-[10px]">Part 3 shows what most leaders don't expect: that the same architecture that makes AI governable is what makes it fast. Governance built into the system doesn't slow decisions — it removes the meetings, escalations, and second-guessing that slow them.</p>
          <p className="leading-[16px] mb-0 text-[10px]">&nbsp;</p>
          <p className="font-['Inria_Serif:Regular',sans-serif] leading-[13px] text-[10px]">Intelligence with shared context doesn't just answer better — it stops asking the wrong questions. And when sectors coordinate through structure instead of memos, the system gets smarter with every use.</p>
        </div>

        {/* City illustration */}
        <div className="absolute h-[310px] left-0 top-[285px] w-full overflow-hidden">
          <img
            alt="Cross-sector AI coordination: Urban Development, Health, Office Building connected through shared AI OS"
            className="absolute w-full object-cover object-top"
            src={cityIllustration}
          />
          {/* Sector labels */}
          <div className="absolute left-[24px] top-[158px] bg-[#1e3455] text-white text-[9px] font-['Inter:Bold',sans-serif] font-bold px-[8px] py-[4px] rounded-[3px]">Urban Development</div>
          <div className="absolute right-[28px] top-[128px] bg-[#1e3455] text-white text-[9px] font-['Inter:Bold',sans-serif] font-bold px-[8px] py-[4px] rounded-[3px]">Health</div>
          <div className="absolute left-[20px] bottom-[28px] bg-[#1e3455] text-white text-[9px] font-['Inter:Bold',sans-serif] font-bold px-[8px] py-[4px] rounded-[3px]">Office Building</div>
        </div>

        {/* Bottom blue bar */}
        <div className="absolute bottom-0 h-[8px] left-0 w-full bg-[#5375c0]" />
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-1px] pointer-events-none" />
    </div>
  );
}
