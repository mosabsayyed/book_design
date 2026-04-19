function TocEntry({ title, page, y }: { title: string; page: string; y: number }) {
  return (
    <div
      className="absolute flex items-baseline left-[51px] right-[39px]"
      style={{ top: `${y}px` }}
    >
      <span className="font-['Inria_Serif:Regular',sans-serif] text-[9px] leading-[17px] text-[#000000] whitespace-nowrap shrink-0">
        {title}
      </span>
      <div
        className="flex-1 mx-[3px]"
        style={{ borderBottom: "0.5px dashed rgba(43,43,43,0.65)", marginBottom: "2px" }}
      />
      <span className="font-['Inria_Serif:Regular',sans-serif] text-[9px] leading-[17px] text-[#27375a] shrink-0">
        {page}
      </span>
    </div>
  );
}

function PartHeader({ title, y }: { title: string; y: number }) {
  return (
    <p
      className="absolute font-['Public_Sans:Bold',sans-serif] font-bold leading-[20px] left-[39px] text-[#6883ac] text-[10px] tracking-[1.5px]"
      style={{ top: `${y}px` }}
    >
      {title}
    </p>
  );
}

export default function IAMNOTAPAGENUMBER002() {
  return (
    <div className="bg-[#f8f9fa] relative size-full" data-name="P2 TOC">
      <div className="relative size-full">
        {/* CONTENTS header */}
        <p className="absolute font-['Source_Sans_Pro:Bold',sans-serif] h-[25px] leading-[normal] left-[40px] not-italic text-[#000000] text-[20px] top-[44px] tracking-[3px] w-[116px]">
          CONTENTS
        </p>

        {/* Preface */}
        <TocEntry title="Preface" page="3" y={74} />

        {/* Part 1 */}
        <PartHeader title="PART 1 — THE ILLUSION OF PROGRESS" y={96} />
        <TocEntry title="1   The New Public-Sector AI Reality" page="7" y={119} />
        <TocEntry title="2   The Rise of the Intelligent Silo" page="12" y={136} />
        <TocEntry title="3   When Caution Becomes the Risk" page="17" y={153} />

        {/* Part 2 */}
        <PartHeader title="PART 2 — THE OPERATING SYSTEM" y={175} />
        <TocEntry title="4   A Nation's Operating System" page="24" y={198} />
        <TocEntry title="5   The Sixth Pillar of National Independence" page="29" y={215} />
        <TocEntry title="6   The Semantic Constitution of the State" page="34" y={232} />

        {/* Part 3 */}
        <PartHeader title="PART 3 — THE MODEL IN PRACTICE" y={254} />
        <TocEntry title="7   Accountability Built In, Not Bolted On" page="41" y={277} />
        <TocEntry title="8   Context: Legitimate Intelligence" page="45" y={294} />
        <TocEntry title="9   One Truth, Many Lenses" page="49" y={311} />
        <TocEntry title="10  When Sectors Speak to Each Other" page="52" y={328} />
        <TocEntry title="11  The National Advantage of Compounding Intelligence" page="54" y={345} />

        {/* Part 4 */}
        <PartHeader title="PART 4 — INSTITUTIONAL DISCIPLINES" y={367} />
        <TocEntry title="12  Guided Acceleration: Five Phases" page="60" y={390} />
        <TocEntry title="13  Architecture Succeeds Through Institutional Will" page="65" y={407} />
        <TocEntry title="14  Locking Strategy into Contract" page="70" y={424} />

        {/* Part 5 */}
        <PartHeader title="PART 5 — THE REGIONAL CASE" y={446} />
        <TocEntry title="15  A Ten-Point Agenda for Public-Sector AI" page="77" y={469} />
        <TocEntry title="16  A Decade Later: What Becomes Possible" page="83" y={486} />

        {/* Appendices */}
        <TocEntry title="Appendix A" page="91" y={508} />
        <TocEntry title="Appendix B" page="92" y={525} />
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-1px] pointer-events-none" />
    </div>
  );
}
