function Figure04Svg() {
  return (
    <div className="absolute h-[155px] left-[43px] overflow-clip top-[220px] w-[334px]" data-name="Figure_04_svg">
      {/* S-curve chart in book's navy palette */}
      <svg className="absolute inset-0 block size-full" viewBox="0 0 334 155" fill="none" preserveAspectRatio="none">
        {/* axes */}
        <line x1="34" y1="130" x2="308" y2="130" stroke="#3f5c7a" strokeWidth="0.6" />
        <line x1="34" y1="15" x2="34" y2="130" stroke="#3f5c7a" strokeWidth="0.6" />
        {/* S-curve */}
        <path
          d="M 34 128 C 110 126 134 118 156 100 C 176 82 202 58 240 42 C 262 34 284 30 308 28"
          stroke="#1e3455"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        {/* phase markers on the curve */}
        <circle cx="72" cy="127" r="3.2" fill="#5a7898" stroke="#ffffff" strokeWidth="1" />
        <circle cx="165" cy="95" r="3.2" fill="#3f5c7a" stroke="#ffffff" strokeWidth="1" />
        <circle cx="260" cy="38" r="3.2" fill="#1e3455" stroke="#ffffff" strokeWidth="1" />
      </svg>

      {/* axis labels */}
      <p className="absolute left-[18px] top-[3px] text-[4px] font-['Inter:Regular',sans-serif] text-[#3f5c7a]">Capability</p>
      <p className="absolute left-[20px] top-[133px] text-[4px] font-['Inter:Regular',sans-serif] text-[#3f5c7a]">Year 0</p>
      <p className="absolute left-[155px] top-[133px] text-[4px] font-['Inter:Regular',sans-serif] text-[#3f5c7a]">Year 5</p>
      <p className="absolute left-[292px] top-[133px] text-[4px] font-['Inter:Regular',sans-serif] text-[#3f5c7a]">Year 10</p>
      <p className="absolute left-[310px] top-[127px] text-[4px] font-['Inter:Regular',sans-serif] text-[#3f5c7a]">Time →</p>

      {/* Phase 1 box — left, above marker */}
      <div className="absolute left-[42px] top-[90px] w-[62px] h-[30px] bg-[#5a7898] rounded-[2px]" />
      <p className="absolute left-[42px] top-[92px] w-[62px] text-center text-[4.5px] font-['Inter:Bold',sans-serif] font-bold text-white tracking-[0.5px]">PHASE 1</p>
      <p className="absolute left-[42px] top-[100px] w-[62px] text-center text-[4px] font-['Inter:Semi_Bold',sans-serif] font-semibold text-white">Foundations</p>
      <p className="absolute left-[42px] top-[110px] w-[62px] text-center text-[3.8px] font-['Inter:Regular',sans-serif] text-[#e0e5ed]">Years 0–2</p>

      {/* Phase 2 box — center, below marker */}
      <div className="absolute left-[135px] top-[105px] w-[62px] h-[30px] bg-[#3f5c7a] rounded-[2px]" />
      <p className="absolute left-[135px] top-[107px] w-[62px] text-center text-[4.5px] font-['Inter:Bold',sans-serif] font-bold text-white tracking-[0.5px]">PHASE 2</p>
      <p className="absolute left-[135px] top-[115px] w-[62px] text-center text-[4px] font-['Inter:Semi_Bold',sans-serif] font-semibold text-white leading-[5px]">Institutional<br />Advantage</p>
      <p className="absolute left-[135px] top-[127px] w-[62px] text-center text-[3.8px] font-['Inter:Regular',sans-serif] text-[#e0e5ed]">Years 3–7</p>

      {/* Phase 3 box — right, above-right of marker */}
      <div className="absolute left-[240px] top-[18px] w-[68px] h-[30px] bg-[#1e3455] rounded-[2px]" />
      <p className="absolute left-[240px] top-[20px] w-[68px] text-center text-[4.5px] font-['Inter:Bold',sans-serif] font-bold text-white tracking-[0.5px]">PHASE 3</p>
      <p className="absolute left-[240px] top-[28px] w-[68px] text-center text-[4px] font-['Inter:Semi_Bold',sans-serif] font-semibold text-white leading-[5px]">Compounding<br />Sovereignty</p>
      <p className="absolute left-[240px] top-[40px] w-[68px] text-center text-[3.8px] font-['Inter:Regular',sans-serif] text-[#e0e5ed]">Years 8+</p>

      {/* bordered container */}
      <div className="absolute bg-[rgba(128,128,128,0.13)] border-[0.5px] border-black border-solid h-[155px] left-0 rounded-[6px] top-0 w-[334px]" />
    </div>
  );
}

function Figure04Caption() {
  return (
    <div className="absolute contents font-['Inria_Serif:Italic',sans-serif] italic left-[43px] text-black top-[385px]" data-name="Figure_04_caption">
      <div className="-translate-x-1/2 absolute leading-[0] left-[59px] text-[10px] text-center top-[385px] whitespace-nowrap">
        <p className="leading-[normal] mb-0 whitespace-pre">{`Figure `}</p>
        <p className="leading-[normal] whitespace-pre">{`20 `}</p>
      </div>
      <p className="absolute h-[20px] leading-[normal] left-[88px] text-[8px] top-[385px] w-[292px]">A decade of compounding returns: value from a national AI OS arrives in three phases and only fully materializes after Year 5.</p>
    </div>
  );
}

export default function P89Ch16P() {
  return (
    <div className="bg-[#f8f9fa] relative size-full" data-name="P89 Ch16 p7">
      <div className="relative size-full">
        <p className="absolute font-['Public_Sans:Regular',sans-serif] font-normal leading-[normal] left-[40px] text-[#808080] text-[7px] top-[20px] whitespace-nowrap">NATIONAL AI OPERATING SYSTEM</p>
        <p className="-translate-x-full absolute font-['Inria_Serif:Italic',sans-serif] h-[12px] italic leading-[normal] left-[380px] text-[#808080] text-[7px] text-right top-[20px] whitespace-nowrap">A DECADE LATER: WHAT BECOMES POSSIBLE</p>
        <div className="absolute bg-[rgba(17,24,39,0.15)] h-px left-[40px] top-[30px] w-[340px]" data-name="Rectangle" />
        <p className="absolute font-['Public_Sans:Regular',sans-serif] font-normal leading-[normal] left-[375px] text-[#27375a] text-[8px] top-[572px] whitespace-nowrap">89</p>

        <div className="absolute font-['Inria_Serif:Regular',sans-serif] leading-[0] left-[40px] not-italic text-[#000000] text-[10px] text-justify top-[55px] w-[340px] whitespace-pre-wrap">
          <p className="leading-[13px] mb-0">
            <span className="font-['Inria_Serif:Bold',sans-serif] leading-[13px] not-italic">Autonomous continuity during crisis.</span>
            <span className="leading-[13px]">{` As noted in earlier chapters, an AI OS supports continuity during disruption. Over a decade, as the system accumulates detailed understanding of how infrastructure, health, energy, and emergency domains intersect, it could be designed with predefined operational authority for extreme scenarios. If human chains of command are temporarily unreachable during a major cyberattack, natural disaster, or other catastrophic event, the OS could sustain critical state functions — rerouting water and power, dispatching emergency logistics, managing hospital supplies — within pre-programmed constitutional and ethical parameters until human leadership is restored.`}</span>
          </p>
        </div>

        <Figure04Svg />
        <Figure04Caption />

        <div className="absolute h-0 left-[40px] top-[567px] w-[340px]" data-name="Footer Divider">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 1">
              <line id="Footer Divider" stroke="var(--stroke-0, #000000)" strokeOpacity="0.15" style={{ stroke: "color(display-p3 0.0670 0.0940 0.1530)", strokeOpacity: "0.15" }} x2="340" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-1px] pointer-events-none" />
    </div>
  );
}
