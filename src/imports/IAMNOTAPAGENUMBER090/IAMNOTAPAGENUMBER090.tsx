export default function IAMNOTAPAGENUMBER090() {
  const questions = [
    "Your agency has a formally approved AI strategy at executive level.",
    "A data governance framework and data stewardship roles exist in your agency.",
    "You have AI tools or models deployed in live operational workflows.",
    "Your AI systems produce auditable outputs traceable to their source data.",
    "Your agency has mapped its core entities to national data standards or taxonomies.",
    "A central AI governance body reviews AI decisions and maintains oversight.",
    "Your AI systems share data or results with at least one other government entity.",
    "You have dedicated, cross-functional AI capability (architects, stewards, product leads).",
    "AI workflows are integrated into cross-agency service delivery or reporting.",
    "Your procurement contracts include architecture interoperability and openness clauses.",
  ];

  const scoring = [
    { range: "0 – 2", level: "Level 0–1 · Building", color: "#27375a", bg: "#f0f4f8", advice: "Pause deployments. Build governance foundations and entity definitions first." },
    { range: "3 – 4", level: "Level 2 · Activation", color: "#6883ac", bg: "#f4f6fa", advice: "More tools won't raise maturity. Shift focus to shared standards — Phase C." },
    { range: "5 – 7", level: "Level 3 · Competence", color: "#3366B3", bg: "#eef3fb", advice: "Data is clean. Execute Day 90 of the Roadmap to connect to the national grid." },
    { range: "8 – 10", level: "Level 4–5 · Pioneer", color: "#27375a", bg: "rgba(39,55,90,0.06)", advice: "Optimal. Operate as a true node within the National AI OS — now drive others." },
  ];

  return (
    <div className="relative size-full bg-white">
      <div className="absolute left-[40px] top-[28px] w-[340px]">
        <p className="text-[7px] tracking-[0.8px] uppercase text-[#6883ac]" style={{ fontFamily: "Public Sans" }}>
          Chapter 15 · Self-Assessment
        </p>
        <div className="mt-2 pl-[10px] border-l-[3px] border-[#d4af37]">
          <p className="text-[13px] leading-[17px] text-[#27375a]" style={{ fontFamily: "Inria Serif", fontWeight: 700 }}>
            Where Does Your Agency Stand? A Self-Assessment Survey
          </p>
        </div>
      </div>

      <div className="absolute left-[40px] top-[86px] w-[340px]" style={{ fontFamily: "Inria Serif" }}>
        <p className="text-[8.5px] leading-[12px] text-[#000000] mb-[8px]">
          Answer each statement honestly. Count the number of statements that are <strong>true</strong> for your agency, then find your score in the key below.
        </p>

        <div className="mb-[8px]">
          {questions.map((q, i) => (
            <div key={i} className="flex items-start gap-[6px] mb-[4px]">
              <div className="flex-shrink-0 w-[13px] h-[13px] border border-[#c0cad8] rounded-[2px] bg-white mt-[0.5px]" />
              <p className="text-[8px] leading-[11px] text-[#222]">
                <span className="font-bold text-[#6883ac]">{i + 1}.</span> {q}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#d3dce8] pt-[6px]">
          <p className="text-[7px] tracking-[0.5px] uppercase text-[#6883ac] mb-[4px]" style={{ fontFamily: "Public Sans" }}>Score Interpretation</p>
          <div className="grid grid-cols-2 gap-[4px]">
            {scoring.map(({ range, level, color, bg, advice }) => (
              <div key={range} className="rounded-[3px] px-[6px] py-[4px]" style={{ background: bg }}>
                <p className="font-bold text-[8px] leading-[11px] mb-[1px]" style={{ color }}>
                  {range} · {level}
                </p>
                <p className="text-[7px] leading-[10px] text-[#808080]">{advice}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
