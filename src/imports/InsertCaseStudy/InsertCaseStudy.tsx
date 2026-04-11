export default function InsertCaseStudy() {
  return (
    <div className="relative size-full bg-white">
      <div className="absolute left-[40px] top-[28px] w-[340px] text-[#111827]">
        <p className="text-[7px] tracking-[0.8px] uppercase text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          Chapter 1 Addendum
        </p>
        <h2 className="mt-2 text-[15px] leading-[19px] text-[#27375a]" style={{ fontFamily: "Inria Serif", fontWeight: 700 }}>
          Case Study: The Illusion of Progress and the Cascade of Siloed AI
        </h2>
      </div>

      <div className="absolute left-[40px] top-[92px] h-[470px] w-[340px] pr-2 text-[10px] leading-[13px] text-[#111827] text-justify" style={{ fontFamily: "Inria Serif" }}>
        <div className="border-l-4 border-[#d9534f] bg-[#f9f9f9] p-3">
          <p className="mb-3">
            To understand the critical danger of fragmented AI, consider a scenario that appears, on paper, to
            be a technological triumph: the automation of municipal permits.
          </p>
          <p className="mb-3">
            Imagine the Ministry of Municipalities purchases an off-the-shelf, highly efficient AI system to
            optimize commercial building permits. The system functions perfectly within its silo, strategically
            delaying specific localized permits to balance immediate zoning constraints. The Ministry celebrates a
            40% increase in processing efficiency. This is the illusion of progress.
          </p>
          <p className="mb-3">
            Because this AI is disconnected from the broader state architecture, it fails to communicate the logic
            of these delays. The cascade begins immediately: The Ministry of Transport&apos;s AI, unaware of the zoning
            delays, misaligns its infrastructure rollout assumptions. Consequently, transport contractors shift
            their resource focus to other districts, drastically altering regional labor demand forecasts. Within
            weeks, the Ministry of Health is caught entirely off guard as local clinics in the newly prioritized
            districts become dangerously overloaded by the sudden influx of workers.
          </p>
          <p className="mb-0 font-bold">
            A local success created a national crisis.
          </p>
          <p className="mt-3 mb-0">
            This is the reality of the intelligent silo. When individual ministries adopt AI at breakneck speed
            without a horizontal, unified architecture, they do not improve state coherence; they simply build
            faster, smarter silos that run straight through the state&apos;s operational fuse boxes.
          </p>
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
