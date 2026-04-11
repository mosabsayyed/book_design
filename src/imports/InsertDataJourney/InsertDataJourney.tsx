export default function InsertDataJourney() {
  return (
    <div className="relative size-full bg-white">
      <div className="absolute left-[40px] top-[28px] w-[340px]">
        <p className="text-[7px] tracking-[0.8px] uppercase text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          Part III Intro Section
        </p>
        <h2 className="mt-2 text-[15px] leading-[19px] text-[#27375a]" style={{ fontFamily: "Inria Serif", fontWeight: 700 }}>
          The Data Journey: Forecasting Housing Capacity
        </h2>
      </div>

      <div className="absolute left-[40px] top-[92px] h-[470px] w-[340px] pr-2 text-[10px] leading-[13px] text-[#111827] text-justify" style={{ fontFamily: "Inria Serif" }}>
        <p className="mb-3">
          Before examining the specific institutional disciplines required to govern this architecture, we must
          understand how these conceptual layers interact dynamically. Let us walk through a single, end-to-end
          lifecycle of a cross-ministry AI deployment.
        </p>
        <p className="mb-3 italic">
          Suppose a senior policymaker submits a complex, natural-language query: "Forecast housing capacity for the
          capital&apos;s metropolitan area over the next decade."
        </p>
        <ol className="list-decimal pl-5">
          <li className="mb-2">
            <span className="font-bold">The User Layer:</span> The query is initiated via a secure, intuitive
            interface accessible to the policymaker.
          </li>
          <li className="mb-2">
            <span className="font-bold">The Governance Layer:</span> Instantly, the system checks permissions. It
            verifies that this specific user is legally authorized to pull demographic data from the Census Bureau
            and infrastructure data from the Municipalities.
          </li>
          <li className="mb-2">
            <span className="font-bold">The Semantic Constitution:</span> Once permissions clear, the query must be
            understood across divided bureaucratic domains. The Ministry of Health defines "capacity" strictly as
            available hospital beds; the Ministry of Transport defines it as peak-hour road throughput. The Semantic
            Constitution aligns these definitions into a shared, governed context.
          </li>
          <li className="mb-2">
            <span className="font-bold">The Binding Layer:</span> With the meaning locked in, the query drops to the
            Binding Layer. This layer pulls real-time, localized data from distinct ministry silos without physically
            moving or copying underlying databases, preserving the data sovereignty of each department.
          </li>
          <li className="mb-2">
            <span className="font-bold">The Intelligence Services Layer:</span> Finally, reasoning models process
            this unified data and deliver a coherent, cross-departmental housing forecast back to the user.
          </li>
        </ol>
        <p className="mt-3 italic">
          The architecture is not merely a data lake; it is a live, reasoning ecosystem where permissions, meaning,
          and analytics operate in milliseconds.
        </p>
      </div>

      <div className="absolute bottom-[14px] left-[40px] w-[340px] border-t border-[#d9e0ea] pt-1">
        <p className="text-[7px] tracking-[0.3px] text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          National AI Operating System
        </p>
      </div>
    </div>
  );
}
