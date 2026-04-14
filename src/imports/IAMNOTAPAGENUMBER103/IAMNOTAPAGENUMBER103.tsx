import { GLOSSARY_SORTED, type GlossaryTerm } from "../../app/data/glossary";

const page2Terms = GLOSSARY_SORTED.slice(22, 44);
const leftCol = page2Terms.slice(0, 11);
const rightCol = page2Terms.slice(11, 22);

function GlossaryEntry({ term }: { term: GlossaryTerm }) {
  return (
    <div style={{ marginBottom: "5px" }}>
      <p
        style={{
          fontFamily: "Inria Serif",
          fontWeight: 700,
          fontSize: "8px",
          lineHeight: "10px",
          color: "#27375a",
          margin: 0,
        }}
      >
        {term.term}
      </p>
      <p
        className="line-clamp-2"
        style={{
          fontFamily: "Inria Serif",
          fontSize: "6.5px",
          lineHeight: "9px",
          color: "#111827",
          margin: "1px 0",
        }}
      >
        {term.description}
      </p>
      <p
        style={{
          fontFamily: "Public Sans",
          fontSize: "5.5px",
          lineHeight: "7px",
          color: "#6883ac",
          margin: 0,
        }}
      >
        Ch. {term.chapters.join(", ")}
      </p>
    </div>
  );
}

export default function IAMNOTAPAGENUMBER103() {
  return (
    <div className="relative size-full bg-white">
      {/* Appendix header */}
      <div className="absolute left-[40px] top-[28px] w-[340px]">
        <p
          className="text-[7px] tracking-[0.8px] uppercase text-[#6883ac]"
          style={{ fontFamily: "Public Sans" }}
        >
          Appendices
        </p>
        <div className="w-fit mt-[6px]">
          <p
            className="font-bold text-[13px] leading-[16px] text-[#27375a] mb-0"
            style={{ fontFamily: "Inria Serif" }}
          >
            Appendix B: Key Terms &amp; Glossary{" "}
            <span className="font-normal italic text-[11px]">(continued)</span>
          </p>
          <div className="h-px bg-[#d4af37] mt-[2px]" />
        </div>
      </div>

      {/* Left column — terms 23–33 */}
      <div className="absolute left-[40px] top-[86px] w-[155px]">
        {leftCol.map((t) => (
          <GlossaryEntry key={t.id} term={t} />
        ))}
      </div>

      {/* Right column — terms 34–44 */}
      <div className="absolute left-[210px] top-[86px] w-[155px]">
        {rightCol.map((t) => (
          <GlossaryEntry key={t.id} term={t} />
        ))}
      </div>

      {/* Footer divider */}
      <div className="absolute h-0 left-[40px] top-[567px] w-[340px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 1">
            <line stroke="rgba(17,24,39,0.15)" x2="340" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>

      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-1px] pointer-events-none" />
    </div>
  );
}
