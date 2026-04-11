function BarcodeGraphicSimulation() {
  return (
    <div className="content-stretch flex gap-px h-[32px] items-start relative shrink-0" data-name="Barcode Graphic Simulation">
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[2px]" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[4px]" data-name="Background" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[3px]" data-name="Background" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[2px]" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[4px]" data-name="Background" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[2px]" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[3px]" data-name="Background" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[2px]" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[4px]" data-name="Background" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[2px]" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-px" data-name="Vertical Divider" />
      <div className="bg-[#041627] h-full shrink-0 w-[3px]" data-name="Background" />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] relative shrink-0 text-[#041627] text-[6px] tracking-[-0.3px] w-[47.2px]">
        <p className="leading-[9px]">978-0-82-41627-0</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[4px] items-center p-[8px] relative rounded-[2px] shrink-0" data-name="Background">
      <BarcodeGraphicSimulation />
      <Container1 />
    </div>
  );
}

function BarcodeTechnicalMetadata() {
  return (
    <div className="absolute content-stretch flex flex-col items-end left-0 top-0" data-name="Barcode & Technical Metadata">
      <Background />
    </div>
  );
}

function Container() {
  return (
    <div className="-translate-x-1/2 absolute h-[61px] left-[calc(50%+146.5px)] top-[516px] w-[85px]" data-name="Container">
      <BarcodeTechnicalMetadata />
    </div>
  );
}

export default function P92BackCover() {
  return (
    <div className="relative size-full" data-name="P92 Back Cover" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 420 595\\' preserveAspectRatio=\\'none\\'><g transform=\\'matrix(1.2859e-15 29.75 -21 1.8217e-15 210 297.5)\\'><foreignObject x=\\'-190\\' y=\\'-190\\' width=\\'380\\' height=\\'380\\'><div xmlns=\\'http://www.w3.org/1999/xhtml\\' style=\\'background-image: conic-gradient(from 90deg, rgb(19, 29, 55) 0%, rgb(26, 45, 89) 4.3269%, rgb(34, 62, 123) 8.6538%, rgb(26, 45, 89) 54.327%, rgb(19, 29, 55) 100%); opacity:1; height: 100%; width: 100%;\\'></div></foreignObject></g></svg>')" }}>
      <div className="relative size-full">
        <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] leading-[16px] left-[38px] not-italic text-[#e3cb8b] text-[10px] text-justify top-[227px] w-[341px]">In fact, the book argues that leaders need to do more, not less. The answer is not to pause current efforts, but to widen the frame: treat AI as an operating-model transformation. This makes missing work visible, from procurement and governance to people capability, change management: the shared context, and operating layer that allows solutions to build on one another. Existing initiatives can still be shaped. There is still time to influence what is already underway.</p>
        <div className="absolute flex h-0 items-center justify-center left-[36px] top-[226px] w-[340px]">
          <div className="flex-none rotate-180">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 1">
                  <line id="Line 25" stroke="var(--stroke-0, #00DAF3)" style={{ stroke: "color(display-p3 0.0000 0.8549 0.9529)", strokeOpacity: "1" }} x2="340" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="absolute font-['Source_Sans_Pro:Bold',sans-serif] leading-[16px] left-[38px] not-italic text-[#e3cb8b] text-[12px] text-justify top-[210px] w-[337px]">A Practical Approach: Don’t Slow Down</p>
        <div className="absolute font-['Source_Sans_Pro:Regular',sans-serif] h-[159px] leading-[0] left-[191px] not-italic text-[#e3cb8b] text-[10px] text-justify top-[350px] w-[184px] whitespace-pre-wrap">
          <p className="leading-[14px] mb-0">{`In its final part, the book shifts to a forward-looking question: if this approach is applied today, how might its effects unfold over the next decade? `}</p>
          <p className="leading-[14px]">The answer is presented as a disciplined exercise in logical compounding, where the gains of one phase create the conditions for the next. The aim is not prediction for its own sake, but a clearer view of what early operating choices may make possible over time.</p>
        </div>
        <div className="absolute font-['Source_Sans_Pro:Bold',sans-serif] leading-[0] left-[37px] not-italic text-[#e3cb8b] text-[12px] top-[350px] w-[150px] whitespace-pre-wrap">
          <p className="leading-[16px] mb-0">{`The Decade Ahead: `}</p>
          <p className="leading-[16px]">{`Early Adopters Stand To Gain Unique Rewards  `}</p>
        </div>
        <div className="absolute flex h-0 items-center justify-center left-[35px] top-[340px] w-[340px]">
          <div className="flex-none rotate-180">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-2px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 2">
                  <line id="Line 26" stroke="var(--stroke-0, #00DAF3)" strokeWidth="2" style={{ stroke: "color(display-p3 0.0000 0.8549 0.9529)", strokeOpacity: "1" }} x2="340" y1="1" y2="1" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] leading-[16px] left-[38px] not-italic text-[#e3cb8b] text-[10px] text-justify top-[134px] w-[339px]">When AI is adopted as a series of separate tools, pilots, and vendor solutions, the result is intelligent silos: systems that perform well within their own boundaries but remain blind to the wider enterprise context. At first, this looks like progress. Very quickly, it becomes difficult to align, govern, and unwind.</p>
        <div className="absolute flex h-0 items-center justify-center left-[36px] top-[133px] w-[340px]">
          <div className="flex-none rotate-180">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 1">
                  <line id="Line 25" stroke="var(--stroke-0, #00DAF3)" style={{ stroke: "color(display-p3 0.0000 0.8549 0.9529)", strokeOpacity: "1" }} x2="340" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="absolute font-['Source_Sans_Pro:Bold',sans-serif] leading-[16px] left-[36px] not-italic text-[#e3cb8b] text-[12px] top-[41px] w-[338px]">The Year of AI: What’s at Stake</p>
        <p className="absolute font-['Source_Sans_Pro:Bold',sans-serif] leading-[16px] left-[38px] not-italic text-[#e3cb8b] text-[12px] text-justify top-[117px] w-[337px]">The Hidden Risk: Intelligent Silos</p>
        <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] h-[47px] leading-[16px] left-[38px] not-italic text-[#e3cb8b] text-[10px] text-justify top-[58px] w-[337px]">Saudi Arabia’s Year of AI is pushing every government entity to move faster. The question is not whether to adopt AI, but how to do it in a way that strengthens the institution rather than fragments it.</p>
        <div className="absolute flex h-0 items-center justify-center left-[36px] top-[57px] w-[340px]">
          <div className="flex-none rotate-180">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-1px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 1">
                  <line id="Line 25" stroke="var(--stroke-0, #00DAF3)" style={{ stroke: "color(display-p3 0.0000 0.8549 0.9529)", strokeOpacity: "1" }} x2="340" y1="0.5" y2="0.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <Container />
        <div className="absolute h-0 left-[376px] top-[513px] w-[340px]" data-name="Line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340 1">
              <line id="Line" stroke="var(--stroke-0, #00DAF3)" style={{ stroke: "color(display-p3 0.0000 0.8549 0.9529)", strokeOpacity: "1" }} x2="340" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="absolute font-['Source_Sans_Pro:Bold',sans-serif] h-[20px] leading-[normal] left-[36px] not-italic text-[#e3cb8b] text-[9px] top-[516px] w-[270px]">About the Author</p>
        <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] leading-[11px] left-[36px] not-italic text-[#e3cb8b] text-[7.5px] top-[528px] w-[270px]">{`Mosab Sayyed is a national transformation architect with three decades bridging strategy and execution across the public and private sectors — spanning telecoms and software across the US, Middle East, and Africa; operations across 20+ countries; and a decade inside Saudi Arabia's Vision 2030 at PwC and McKinsey. In 2023, he founded AI Twin Tech to restructure national transformation through AI.`}</p>
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-1px] pointer-events-none" />
    </div>
  );
}