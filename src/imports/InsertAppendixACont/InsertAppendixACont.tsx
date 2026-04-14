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

      <div className="absolute left-[40px] top-[92px] w-[340px] pr-2 text-[10px] leading-[13px] text-[#111827] text-justify" style={{ fontFamily: "Inria Serif" }}>
        <div className="overflow-hidden border border-[#d3dce8]">
          <table className="w-full border-collapse text-[8px] leading-[10px]" style={{ fontFamily: "Inria Serif" }}>
            <thead>
              <tr className="bg-[#27375a] text-white">
                <th className="border border-[#d3dce8] p-1 text-left uppercase tracking-[0.4px]" style={{ fontFamily: "Public Sans" }}>Level</th>
                <th className="border border-[#d3dce8] p-1 text-left uppercase tracking-[0.4px]" style={{ fontFamily: "Public Sans" }}>NAII Stage</th>
                <th className="border border-[#d3dce8] p-1 text-left uppercase tracking-[0.4px]" style={{ fontFamily: "Public Sans" }}>Public Sector / Agency OS Characteristics</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-[#d3dce8] p-1 text-center" style={{ fontFamily: "Public Sans", fontWeight: 700 }}>4</td>
                <td className="border border-[#d3dce8] p-1" style={{ fontWeight: 700 }}>Excellence</td>
                <td className="border border-[#d3dce8] p-1">AI systems operate on the National AI OS. Binding-layer federation and permission logic are consistently enforced.</td>
              </tr>
              <tr className="bg-[#f5f8fc]">
                <td className="border border-[#d3dce8] p-1 text-center" style={{ fontFamily: "Public Sans", fontWeight: 700 }}>5</td>
                <td className="border border-[#d3dce8] p-1" style={{ fontWeight: 700 }}>Pioneer</td>
                <td className="border border-[#d3dce8] p-1">Government functions as a compounding intelligence system with predictive governance and near-zero-friction services.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
