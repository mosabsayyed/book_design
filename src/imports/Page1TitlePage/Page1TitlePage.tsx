import imgGeminiGenerut1 from "./b3ba4ea221fedcd62f53e6d965e7f9ae0e844550.png";
import imgObject from "./8bf68da5ef98947ad0d7664ddb9c3a200dfa2023.png";

function Group() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute bg-white h-[595px] left-0 top-0 w-[420px]" />
      <div className="absolute bg-[#111827] h-[210.185px] left-0 top-0 w-[420px]" data-name="Navy Block" />
      <div className="absolute bg-gradient-to-r from-[#1e3455] h-[3.137px] left-0 to-[rgba(30,52,85,0.3)] top-[210.18px] via-1/2 via-[#5a7898] w-[420px]" data-name="Accent Line" />
      <p className="absolute font-['Inria_Serif:Bold_Italic',sans-serif] h-[35.554px] italic leading-[normal] left-[58px] text-[#a3d0ff] text-[28px] top-[39.74px] tracking-[8px] w-[189px]">NATIONAL</p>
      <p className="absolute font-['Inter:Black',sans-serif] font-black h-[113.981px] leading-[normal] left-[58px] not-italic text-[90px] text-white top-[60.65px] tracking-[4px] w-[102px]">AI</p>
      <div className="absolute font-['Rajdhani:Bold',sans-serif] h-[117.118px] leading-[0] left-[60px] not-italic text-[#c8d2dc] text-[48px] top-[156.63px] tracking-[3px] w-[241px]">
        <p className="leading-[56px] mb-0">OPERATING</p>
        <p className="leading-[56px] text-[#1e3852]">SYSTEM</p>
      </div>
      <div className="absolute font-['Playfair_Display:Regular',sans-serif] font-normal h-[46.011px] leading-[0] left-[35px] text-[#111827] text-[20px] top-[479.97px] tracking-[0.3px] w-[288px]">
        <p className="leading-[22px] mb-0">A Practical Handbook for</p>
        <p className="leading-[22px]">Government in the Middle East</p>
      </div>
      <div className="absolute bg-[#111827] h-[0.523px] left-[36px] opacity-15 top-[533.3px] w-[348px]" data-name="Bottom Divider" />
      <p className="absolute font-['Source_Sans_Pro:SemiBold',sans-serif] h-[18.822px] leading-[normal] left-[36px] not-italic text-[#111827] text-[14px] top-[547.94px] tracking-[1.5px] w-[103px]">Mosab Sayyed</p>
    </div>
  );
}

function GeminiGenerut() {
  return (
    <div className="absolute h-[183px] left-0 top-[270.86px] w-[420px]" data-name="Gemini_Generut 1">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[150.56%] left-[-24.91%] max-w-none top-[-39.04%] w-[152.81%]" src={imgGeminiGenerut1} />
      </div>
      <div className="absolute bg-[rgba(17,24,39,0.49)] blur-[2px] inset-0" />
      <div className="absolute inset-[2.19%_14.76%_9.84%_14.29%]" data-name="Object">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[99.57%] left-[0.18%] max-w-none top-[0.38%] w-[99.79%]" src={imgObject} />
        </div>
      </div>
    </div>
  );
}

function Main() {
  return (
    <div className="absolute contents left-0 top-0" data-name="Main">
      <Group />
      <div className="absolute h-0 left-0 top-[268.74px] w-[420px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 420 1">
            <line id="Line 3" stroke="var(--stroke-0, #111827)" style={{ stroke: "color(display-p3 0.0667 0.0941 0.1529)", strokeOpacity: "1" }} x2="420" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <GeminiGenerut />
      <div className="absolute h-0 left-0 top-[460.11px] w-[420px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 420 1">
            <line id="Line 3" stroke="var(--stroke-0, #111827)" style={{ stroke: "color(display-p3 0.0667 0.0941 0.1529)", strokeOpacity: "1" }} x2="420" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Page1TitlePage() {
  return (
    <div className="bg-[#f8f9fa] relative size-full" data-name="Page 1: Title Page">
      <Main />
    </div>
  );
}