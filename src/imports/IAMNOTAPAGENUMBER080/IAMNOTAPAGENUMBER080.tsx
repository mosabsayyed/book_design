export default function IAMNOTAPAGENUMBER080() {
  return (
    <div className="bg-[#f8f9fa] relative size-full">
      <div className="relative size-full">
        {/* Header divider */}
        <div className="absolute bg-[rgba(17,24,39,0.15)] h-px left-[40px] top-[30px] w-[340px]" />

        {/* Insert heading */}
        <div className="absolute left-[40px] top-[43px] w-[340px]">
          <p className="font-bold text-[13px] leading-[16px] text-[#27375a] mb-0" style={{ fontFamily: "Inria Serif" }}>
            Sample Procurement Language
          </p>
          <div className="h-px bg-[#d4af37] mt-[3px] w-full" />
        </div>

        {/* Content */}
        <div className="absolute left-[40px] top-[72px] w-[340px]">
          <p
            className="text-[9px] leading-[13px] text-[#555] italic mb-[10px]"
            style={{ fontFamily: "Inria Serif" }}
          >
            Suggested contractual clause for vendor procurement under the National AI Operating System
            framework — to be appended to all relevant AI-related contracts:
          </p>

          {/* Blockquote */}
          <blockquote className="border-l-[3px] border-[#27375a] bg-[rgba(39,55,90,0.04)] px-[12px] py-[10px]">
            <p
              className="text-[9px] leading-[13px] text-[#111827] italic mb-[8px]"
              style={{ fontFamily: "Inria Serif" }}
            >
              &ldquo;The Vendor acknowledges that the procured system will operate as a node within the
              National AI Operating System. The Vendor agrees that any artificial intelligence, machine
              learning, or predictive analytics system deployed under this contract must be fully
              interoperable with the State&apos;s Common Reference Model.
            </p>
            <p
              className="text-[9px] leading-[13px] text-[#111827] italic mb-[8px]"
              style={{ fontFamily: "Inria Serif" }}
            >
              The system must expose secure, standardised APIs to the national Integration Layer, allowing
              for read-access of synthesised outputs and adherence to the state&apos;s Semantic Constitution
              without compromising underlying departmental data sovereignty.
            </p>
            <p
              className="text-[9px] leading-[13px] text-[#111827] italic mb-0"
              style={{ fontFamily: "Inria Serif" }}
            >
              Systems that operate as closed &lsquo;black boxes&rsquo;, fail to provide strict Knowledge
              Transfer proof upon closure, or require exclusive data centralisation outside the State&apos;s
              defined AI infrastructure, will be deemed non-compliant and subject to immediate contract
              termination at the Vendor&apos;s expense.&rdquo;
            </p>
          </blockquote>

          <p
            className="text-[8px] leading-[12px] text-[#666] mt-[12px]"
            style={{ fontFamily: "Inria Serif" }}
          >
            This language operationalises the five procurement principles discussed in this chapter:
            semantic openness, governance alignment, institutional control, auditability, and vendor
            independence. It should be adapted to local legal standards and reviewed by the relevant
            contracting authority before use.
          </p>
        </div>

        {/* Footer divider */}
        <div className="absolute h-0 left-[40px] top-[567px] w-[340px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 1">
              <line stroke="rgba(17,24,39,0.15)" x2="340" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>

        {/* Running headers */}
        <p
          className="absolute font-normal leading-normal left-[40px] text-[#808080] text-[6px] top-[20px] whitespace-nowrap"
          style={{ fontFamily: "Public Sans" }}
        >
          NATIONAL AI OPERATING SYSTEM
        </p>
        <p
          className="absolute leading-normal left-[178px] not-italic text-[#808080] text-[7px] top-[20px] whitespace-nowrap"
          style={{ fontFamily: "Inria Serif" }}
        >
          LOCKING STRATEGY INTO CONTRACT
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-1px] pointer-events-none" />
    </div>
  );
}
