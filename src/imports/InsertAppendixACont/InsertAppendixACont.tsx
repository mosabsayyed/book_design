export default function InsertAppendixACont() {
  return (
    <div className="relative size-full bg-white">
      <div className="absolute left-[40px] top-[28px] w-[340px]">
        <p className="text-[7px] tracking-[0.8px] uppercase text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          Appendices
        </p>
        <h2 className="mt-2 text-[15px] leading-[19px] text-[#27375a]" style={{ fontFamily: "Inria Serif", fontWeight: 700 }}>
          Appendix A: Public Sector AI Maturity Matrix (continued)
        </h2>
      </div>

      <div className="absolute left-[40px] top-[92px] h-[470px] w-[340px] pr-2 text-[10px] leading-[13px] text-[#111827] text-justify" style={{ fontFamily: "Inria Serif" }}>
        <div className="overflow-hidden rounded border border-[#c8d2dc]">
          <table className="w-full border-collapse text-[8px] leading-[10px]" style={{ fontFamily: "Inter" }}>
            <thead>
              <tr className="bg-[#005a5a] text-white">
                <th className="border border-[#c8d2dc] p-1 text-left">Level</th>
                <th className="border border-[#c8d2dc] p-1 text-left">NAII Stage</th>
                <th className="border border-[#c8d2dc] p-1 text-left">Characteristics</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-[#c8d2dc] p-1">4</td>
                <td className="border border-[#c8d2dc] p-1">Excellence</td>
                <td className="border border-[#c8d2dc] p-1">AI systems operate on the National AI OS with real-time cross-ministry logic and automated permissions.</td>
              </tr>
              <tr className="bg-[#f9f9f9]">
                <td className="border border-[#c8d2dc] p-1">5</td>
                <td className="border border-[#c8d2dc] p-1">Pioneer</td>
                <td className="border border-[#c8d2dc] p-1">Government behaves as a compounding intelligence system with proactive governance and near-frictionless services.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="absolute bottom-[14px] left-[40px] w-[340px] border-t border-[#d9e0ea] pt-1">
        <p className="text-[7px] tracking-[0.3px] text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          National AI Operating System
        </p>
      </div>
    </div>
  );
}
