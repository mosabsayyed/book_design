export default function InsertTacticalRoadmap() {
  return (
    <div className="relative size-full bg-white">
      <div className="absolute left-[40px] top-[28px] w-[340px]">
        <p className="text-[7px] tracking-[0.8px] uppercase text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          Implementation Insert
        </p>
        <h2 className="mt-2 text-[15px] leading-[19px] text-[#27375a]" style={{ fontFamily: "Inria Serif", fontWeight: 700 }}>
          The Day 1-30-90 Tactical Roadmap
        </h2>
      </div>

      <div className="absolute left-[40px] top-[92px] h-[470px] w-[340px] pr-2 text-[10px] leading-[13px] text-[#111827] text-justify" style={{ fontFamily: "Inria Serif" }}>
        <p className="mb-3">
          Understanding the necessity of a National AI OS is insufficient. Leaders must lock this strategy into
          institutional contracts immediately. Because procurement cycles are rigid, change must begin inside the RFP
          process. If it is not in the contract, it does not exist.
        </p>
        <ul className="list-disc pl-5">
          <li className="mb-2">
            <span className="font-bold">Day 1 (Audit):</span> Conduct an immediate audit of all current and pending
            AI vendor contracts. Identify silo risks, proprietary algorithms that refuse external API connections, and
            vendor lock-in traps.
          </li>
          <li className="mb-2">
            <span className="font-bold">Day 30 (Baseline):</span> Establish your ministry&apos;s data contribution
            baseline. Define key terms and metrics to be submitted to the national Semantic Constitution.
          </li>
          <li>
            <span className="font-bold">Day 90 (Mandate):</span> Draft and enforce new procurement guidelines.
            Mandate that all future AI tools connect to the shared Binding Layer and comply with national data
            sovereignty standards.
          </li>
        </ul>
      </div>

      <div className="absolute bottom-[14px] left-[40px] w-[340px] border-t border-[#d9e0ea] pt-1">
        <p className="text-[7px] tracking-[0.3px] text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          National AI Operating System
        </p>
      </div>
    </div>
  );
}
