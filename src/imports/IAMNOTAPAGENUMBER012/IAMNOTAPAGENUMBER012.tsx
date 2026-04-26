function Figure20Svg() {
  return (
    <div className="absolute h-[150px] left-[43px] overflow-clip top-[190px] w-[334px]" data-name="Figure_20_svg">
      {/* LEFT: FRAGMENTED (scattered silos) */}
      <p className="absolute left-[13px] top-[7px] w-[146px] text-center text-[5px] font-['Inter:Bold',sans-serif] font-bold text-[#5a7898] tracking-[0.5px]">FRAGMENTED</p>
      {/* scattered silo boxes */}
      <div className="absolute left-[22px] top-[26px] w-[40px] h-[22px] bg-[#5a7898] rounded-[1px]" />
      <p className="absolute left-[22px] top-[29px] w-[40px] text-center text-[4.5px] font-['Inter:Bold',sans-serif] font-bold text-white">Ministry A</p>
      <p className="absolute left-[22px] top-[36px] w-[40px] text-center text-[3.8px] font-['Inter:Regular',sans-serif] text-[#e0e5ed]">Local silo</p>

      <div className="absolute left-[78px] top-[22px] w-[40px] h-[22px] bg-[#3f5c7a] rounded-[1px]" />
      <p className="absolute left-[78px] top-[25px] w-[40px] text-center text-[4.5px] font-['Inter:Bold',sans-serif] font-bold text-white">Agency B</p>
      <p className="absolute left-[78px] top-[32px] w-[40px] text-center text-[3.8px] font-['Inter:Regular',sans-serif] text-[#e0e5ed]">Its own view</p>

      <div className="absolute left-[120px] top-[52px] w-[40px] h-[22px] bg-[#5a7898] rounded-[1px]" />
      <p className="absolute left-[120px] top-[55px] w-[40px] text-center text-[4.5px] font-['Inter:Bold',sans-serif] font-bold text-white">Authority C</p>
      <p className="absolute left-[120px] top-[62px] w-[40px] text-center text-[3.8px] font-['Inter:Regular',sans-serif] text-[#e0e5ed]">Separate</p>

      <div className="absolute left-[36px] top-[72px] w-[40px] h-[22px] bg-[#3f5c7a] rounded-[1px]" />
      <p className="absolute left-[36px] top-[75px] w-[40px] text-center text-[4.5px] font-['Inter:Bold',sans-serif] font-bold text-white">Sector D</p>
      <p className="absolute left-[36px] top-[82px] w-[40px] text-center text-[3.8px] font-['Inter:Regular',sans-serif] text-[#e0e5ed]">Isolated data</p>

      <div className="absolute left-[86px] top-[92px] w-[40px] h-[22px] bg-[#5a7898] rounded-[1px]" />
      <p className="absolute left-[86px] top-[95px] w-[40px] text-center text-[4.5px] font-['Inter:Bold',sans-serif] font-bold text-white">Program E</p>
      <p className="absolute left-[86px] top-[102px] w-[40px] text-center text-[3.8px] font-['Inter:Regular',sans-serif] text-[#e0e5ed]">Own model</p>

      {/* Divider between halves */}
      <div className="absolute left-[167px] top-[8px] h-[134px] w-px bg-[#728eaa] opacity-60" />

      {/* RIGHT: SHARED (hub + spokes) */}
      <p className="absolute left-[175px] top-[7px] w-[146px] text-center text-[5px] font-['Inter:Bold',sans-serif] font-bold text-[#1e3455] tracking-[0.5px]">SHARED</p>

      {/* Hub (center of right side) */}
      <svg className="absolute inset-0 block size-full" viewBox="0 0 334 150" fill="none">
        {/* Spokes from hub to 5 nodes */}
        <line x1="248" y1="75" x2="215" y2="50" stroke="#728eaa" strokeWidth="0.6" />
        <line x1="248" y1="75" x2="280" y2="45" stroke="#728eaa" strokeWidth="0.6" />
        <line x1="248" y1="75" x2="305" y2="75" stroke="#728eaa" strokeWidth="0.6" />
        <line x1="248" y1="75" x2="280" y2="110" stroke="#728eaa" strokeWidth="0.6" />
        <line x1="248" y1="75" x2="200" y2="100" stroke="#728eaa" strokeWidth="0.6" />
        {/* Hub circle */}
        <circle cx="248" cy="75" r="18" fill="#1e3455" />
      </svg>
      <p className="absolute left-[230px] top-[70px] w-[36px] text-center text-[5px] font-['Inter:Bold',sans-serif] font-bold text-white tracking-[0.5px]">AI OS</p>
      <p className="absolute left-[230px] top-[77px] w-[36px] text-center text-[3.5px] font-['Inter:Regular',sans-serif] text-[#e0e5ed]">shared context</p>

      {/* 5 node boxes around hub */}
      <div className="absolute left-[193px] top-[44px] w-[28px] h-[12px] bg-[#5a7898] rounded-[1px]" />
      <p className="absolute left-[193px] top-[46px] w-[28px] text-center text-[4px] font-['Inter:Bold',sans-serif] font-bold text-white">Ministry A</p>

      <div className="absolute left-[266px] top-[40px] w-[28px] h-[12px] bg-[#5a7898] rounded-[1px]" />
      <p className="absolute left-[266px] top-[42px] w-[28px] text-center text-[4px] font-['Inter:Bold',sans-serif] font-bold text-white">Agency B</p>

      <div className="absolute left-[293px] top-[70px] w-[28px] h-[12px] bg-[#5a7898] rounded-[1px]" />
      <p className="absolute left-[293px] top-[72px] w-[28px] text-center text-[4px] font-['Inter:Bold',sans-serif] font-bold text-white">Auth. C</p>

      <div className="absolute left-[266px] top-[105px] w-[28px] h-[12px] bg-[#5a7898] rounded-[1px]" />
      <p className="absolute left-[266px] top-[107px] w-[28px] text-center text-[4px] font-['Inter:Bold',sans-serif] font-bold text-white">Sector D</p>

      <div className="absolute left-[180px] top-[95px] w-[28px] h-[12px] bg-[#5a7898] rounded-[1px]" />
      <p className="absolute left-[180px] top-[97px] w-[28px] text-center text-[4px] font-['Inter:Bold',sans-serif] font-bold text-white">Program E</p>

      {/* bordered container */}
      <div className="absolute bg-[rgba(128,128,128,0.13)] border-[0.5px] border-black border-solid h-[150px] left-0 rounded-[6px] top-0 w-[334px]" />
    </div>
  );
}

function Figure20Caption() {
  return (
    <div className="absolute contents font-['Inria_Serif:Italic',sans-serif] italic left-[43px] text-black top-[350px]" data-name="Figure_20_caption">
      <div className="-translate-x-1/2 absolute leading-[0] left-[59px] text-[10px] text-center top-[350px] whitespace-nowrap">
        <p className="leading-[normal] mb-0 whitespace-pre">{`Figure `}</p>
        <p className="leading-[normal] whitespace-pre">{`20 `}</p>
      </div>
      <p className="absolute h-[20px] leading-[normal] left-[88px] text-[8px] top-[350px] w-[292px]">Fragmented vs shared intelligence: scattered local models produce no coherence; a shared reference model lets every system reason from the same context.</p>
    </div>
  );
}

export default function P11Ch1P() {
  return (
    <div className="bg-[#f8f9fa] relative size-full" data-name="P11 Ch1 p6">
      <div className="relative size-full">
        <div className="absolute bg-[rgba(17,24,39,0.15)] h-px left-[40px] top-[30px] w-[340px]" data-name="Rectangle" />
        <p className="absolute font-['Public_Sans:Regular',sans-serif] font-normal leading-[normal] left-[375px] text-[#27375a] text-[8px] top-[572px] whitespace-nowrap">11</p>
        <div className="absolute font-['Inria_Serif:Regular',sans-serif] leading-[0] left-[40px] not-italic text-[#000000] text-[10px] text-justify top-[55px] w-[340px] whitespace-pre-wrap">
          <p className="leading-[13px] mb-0">Governance often arrives late, bolted on as an afterthought rather than designed into the system from the start.</p>
          <p className="leading-[13px] mb-0">&nbsp;</p>
          <p className="leading-[13px]">Most important and least understood is the operating-system layer at the foundation of the entire structure. This is the shared context that allows tools, domains, and users to reason from compatible entities, timelines, dependencies, and definitions.</p>
        </div>
        <Figure20Svg />
        <Figure20Caption />
        <div className="absolute h-0 left-[40px] top-[567px] w-[340px]" data-name="Footer Divider">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 1">
              <line id="Footer Divider" stroke="var(--stroke-0, #000000)" strokeOpacity="0.15" style={{ stroke: "color(display-p3 0.0670 0.0940 0.1530)", strokeOpacity: "0.15" }} x2="340" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="absolute font-['Public_Sans:Regular',sans-serif] font-normal leading-[normal] left-[40px] text-[#808080] text-[7px] top-[20px] whitespace-nowrap">NATIONAL AI OPERATING SYSTEM</p>
        <p className="absolute font-['Public_Sans:Regular',sans-serif] font-normal leading-[normal] left-[217px] text-[#808080] text-[7px] top-[20px] whitespace-nowrap">THE NEW PUBLIC-SECTOR AI REALITY</p>
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-1px] pointer-events-none" />
    </div>
  );
}
