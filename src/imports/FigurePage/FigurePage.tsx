/**
 * Generic full-bleed figure page used for the 22 newly-inserted diagrams.
 * Renders a PNG figure centered on a standard book page with a caption.
 */
interface FigurePageProps {
  figureNumber: number;
  imageSrc: string;
  caption: string;
  runningHeader?: string;
  pageNumber: number;
}

export default function FigurePage({
  figureNumber, imageSrc, caption, runningHeader = "NATIONAL AI OPERATING SYSTEM", pageNumber,
}: FigurePageProps) {
  return (
    <div className="bg-[#f8f9fa] relative size-full" data-name={`Figure ${figureNumber} page`}>
      <div className="relative size-full">
        {/* Header */}
        <p className="absolute font-['Public_Sans:Regular',sans-serif] font-normal leading-[normal] left-[40px] text-[#808080] text-[7px] top-[20px] whitespace-nowrap">
          {runningHeader}
        </p>
        <p className="-translate-x-full absolute font-['Inria_Serif:Italic',sans-serif] italic leading-[normal] left-[380px] text-[#808080] text-[7px] text-right top-[20px] whitespace-nowrap">
          {`Figure ${figureNumber}`}
        </p>
        <div className="absolute bg-[rgba(17,24,39,0.15)] h-px left-[40px] top-[30px] w-[340px]" />

        {/* Figure image */}
        <div className="absolute left-[43px] top-[80px] w-[334px] h-[400px] overflow-hidden bg-[rgba(128,128,128,0.05)] border-[0.5px] border-black border-solid rounded-[6px] flex items-center justify-center">
          <img
            src={imageSrc}
            alt={`Figure ${figureNumber}`}
            className="block max-w-full max-h-full object-contain"
          />
        </div>

        {/* Caption */}
        <div className="absolute left-[43px] top-[495px] w-[334px] font-['Inria_Serif:Italic',sans-serif] italic">
          <p className="absolute left-0 top-0 text-[10px] whitespace-nowrap text-black m-0">
            {`Figure ${figureNumber}`}
          </p>
          <p className="absolute left-[55px] top-0 text-[8px] leading-[11px] text-black m-0 w-[280px]">
            {caption}
          </p>
        </div>

        {/* Footer */}
        <div className="absolute h-0 left-[40px] top-[567px] w-[340px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 1">
              <line stroke="rgba(17,24,39,0.15)" x2="340" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="absolute font-['Public_Sans:Regular',sans-serif] font-normal leading-[normal] left-[375px] text-[#27375a] text-[8px] top-[572px] whitespace-nowrap">
          {pageNumber}
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-1px] pointer-events-none" />
    </div>
  );
}
