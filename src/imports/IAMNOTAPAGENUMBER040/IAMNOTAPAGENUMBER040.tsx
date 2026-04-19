export default function IAMNOTAPAGENUMBER040() {
  return (
    <div className="relative size-full bg-white">
      <div className="absolute left-[40px] top-[28px] w-[340px] text-[#000000]">
        <p className="text-[7px] tracking-[0.8px] uppercase text-[#6883ac]" style={{ fontFamily: "Inter" }}>
          Chapter 6 · Running Case Study — Callback
        </p>
        <div className="mt-2 pl-[10px] border-l-[3px] border-[#d4af37]">
          <p className="text-[13px] leading-[17px] text-[#27375a]" style={{ fontFamily: "Inria Serif", fontWeight: 700 }}>
            Revisiting the Cascade: The Semantic Failure
          </p>
        </div>
      </div>

      <div className="absolute left-[40px] top-[86px] w-[340px]" style={{ fontFamily: "Inria Serif" }}>
        <div className="border-l-[3px] border-[#27375a] bg-[rgba(39,55,90,0.04)] p-3 text-[10px] leading-[13px] text-[#000000] text-justify mb-[0px]">
          <p className="mb-3">
            Recall the municipal permit crisis from Chapter 1, where a localized zoning delay eventually
            caused local health clinics to overflow. How did the intelligence fail to cross departmental lines?
          </p>
          <p className="mb-3">
            The root cause was a lack of a Semantic Constitution. Even if the Ministry of Municipalities had
            sent their raw data to the Ministry of Transport and the Ministry of Health, the receiving AI
            systems would not have understood it. To the Transport AI, &quot;capacity&quot; meant peak-hour road
            throughput. To the Health AI, &quot;capacity&quot; meant available hospital beds. Because there was no
            shared, legally governed definition of these entities, the data was effectively written in foreign
            languages.
          </p>
          <p className="mb-0">
            By establishing a Semantic Constitution, the state ensures that a &quot;delayed permit&quot; object carries
            a universal meaning that instantly translates into actionable logic for both road contractors and
            hospital administrators. The cascade that began in Chapter 1 had a name: it was a semantic failure.
            And the Semantic Constitution is its cure.
          </p>
        </div>
      </div>

      {/* End of Part II */}
      <div className="absolute left-[40px] top-[360px] w-[340px] flex flex-col items-center gap-[5px]">
        <svg width="50" height="1" viewBox="0 0 50 1"><line x1="0" y1="0.5" x2="50" y2="0.5" stroke="#d4af37" strokeOpacity="0.7" /></svg>
        <p className="font-['Public_Sans:Regular',sans-serif] text-[7px] tracking-[2px] uppercase text-[#a8a8a8] text-center">End of Part Two</p>
      </div>
    </div>
  );
}
