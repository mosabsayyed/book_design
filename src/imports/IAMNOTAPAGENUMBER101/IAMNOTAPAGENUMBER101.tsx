export default function IAMNOTAPAGENUMBER101() {
  return (
    <div className="relative size-full bg-white">
      <div className="absolute left-[40px] top-[28px] w-[340px]">
        <p className="text-[7px] tracking-[0.8px] uppercase text-[#6883ac]" style={{ fontFamily: "Public Sans" }}>
          Appendices
        </p>
        <div className="w-fit mt-[6px]">
          <p className="font-bold text-[13px] leading-[16px] text-[#27375a] mb-0" style={{ fontFamily: "Inria Serif" }}>Appendix A: Public Sector AI Maturity Matrix (NAII Aligned)</p>
          <div className="h-px bg-[#d4af37] mt-[2px]" />
        </div>
      </div>

      <div className="absolute left-[40px] top-[92px] w-[340px] pr-2 text-[10px] leading-[13px] text-[#111827] text-justify" style={{ fontFamily: "Inria Serif" }}>
        <p className="mb-3 italic text-[9px]">
          Adapted from the National Artificial Intelligence Index (NAII) model by SDAIA and contextualized for the
          National AI Operating System.
        </p>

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
                <td className="border border-[#d3dce8] p-1 text-center" style={{ fontFamily: "Public Sans", fontWeight: 700 }}>0</td>
                <td className="border border-[#d3dce8] p-1" style={{ fontWeight: 700 }}>Absence of Capabilities</td>
                <td className="border border-[#d3dce8] p-1">No formalized AI strategy. Data is highly fragmented, localized, and undocumented. No readiness for integration with shared national architecture.</td>
              </tr>
              <tr className="bg-[#f5f8fc]">
                <td className="border border-[#d3dce8] p-1 text-center" style={{ fontFamily: "Public Sans", fontWeight: 700 }}>1</td>
                <td className="border border-[#d3dce8] p-1" style={{ fontWeight: 700 }}>Building</td>
                <td className="border border-[#d3dce8] p-1">Agencies procure AI tools independently with high lock-in risk. Governance awareness starts, but shared semantics are absent.</td>
              </tr>
              <tr>
                <td className="border border-[#d3dce8] p-1 text-center" style={{ fontFamily: "Public Sans", fontWeight: 700 }}>2</td>
                <td className="border border-[#d3dce8] p-1" style={{ fontWeight: 700 }}>Activation</td>
                <td className="border border-[#d3dce8] p-1">Point-to-point API bridges emerge and infrastructure matures, but conflicting definitions still create cross-agency errors.</td>
              </tr>
              <tr className="bg-[#f5f8fc]">
                <td className="border border-[#d3dce8] p-1 text-center" style={{ fontFamily: "Public Sans", fontWeight: 700 }}>3</td>
                <td className="border border-[#d3dce8] p-1" style={{ fontWeight: 700 }}>Competence</td>
                <td className="border border-[#d3dce8] p-1">Agency aligns with the national Semantic Constitution. Procurement mandates interoperability and governance compliance.</td>
              </tr>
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
