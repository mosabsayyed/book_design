export default function InsertAppendixB() {
  return (
    <div className="relative size-full bg-white">
      <div className="absolute left-[40px] top-[28px] w-[340px]">
        <p className="text-[7px] tracking-[0.8px] uppercase text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          Appendices
        </p>
        <h2 className="mt-2 text-[15px] leading-[19px] text-[#27375a]" style={{ fontFamily: "Inria Serif", fontWeight: 700 }}>
          Appendix B: Mock RFP Boilerplate Language
        </h2>
      </div>

      <div className="absolute left-[40px] top-[92px] h-[470px] w-[340px] pr-2 text-[10px] leading-[13px] text-[#111827] text-justify" style={{ fontFamily: "Inria Serif" }}>
        <p className="mb-3 italic">To be inserted into all future vendor procurement contracts:</p>
        <blockquote className="border-l-4 border-[#5bc0de] bg-[#f9f9f9] p-3 italic">
          "The Vendor agrees that any artificial intelligence, machine learning, or predictive analytics system
          deployed under this contract must be fully interoperable with the [State/National] Common Reference Model.
          The system must expose secure, standardized APIs to the national Binding Layer, allowing for read-access of
          synthesized outputs without compromising underlying departmental data sovereignty. Systems that operate as
          closed 'black boxes' or require exclusive data centralization outside the National AI OS framework will be
          disqualified."
        </blockquote>
      </div>

      <div className="absolute bottom-[14px] left-[40px] w-[340px] border-t border-[#d9e0ea] pt-1">
        <p className="text-[7px] tracking-[0.3px] text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          National AI Operating System
        </p>
      </div>
    </div>
  );
}
