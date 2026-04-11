import { useState } from "react";
import Coverpage from "../imports/Coverpage/Coverpage";
import P2Toc from "../imports/P2Toc/P2Toc";
import P3Preface1 from "../imports/P3Preface1/P3Preface1";
import P4Preface2 from "../imports/P4Preface2/P4Preface2";
import P5P0101 from "../imports/P5P0101/P5P0101";
import P6P0102 from "../imports/P6P0102/P6P0102";
import P7Ch1P2 from "../imports/P7Ch1P2/P7Ch1P2";
import P8Ch1P3 from "../imports/P8Ch1P3/P8Ch1P3";
import InsertCaseStudy from "../imports/InsertCaseStudy/InsertCaseStudy";
import P9Ch1P4 from "../imports/P9Ch1P4/P9Ch1P4";
import P10Ch1P5 from "../imports/P10Ch1P5/P10Ch1P5";
import P11Ch1P6 from "../imports/P11Ch1P6-1/P11Ch1P6";
import P12Ch2P1 from "../imports/P12Ch2P1-1/P12Ch2P1";
import P13Ch2P2 from "../imports/P13Ch2P2-1/P13Ch2P2";
import P14Ch2P3 from "../imports/P14Ch2P3-1/P14Ch2P3";
import P15Ch2P4 from "../imports/P15Ch2P4-1/P15Ch2P4";
import P16Ch2P5 from "../imports/P16Ch2P5-1/P16Ch2P5";
import P17Ch3P1 from "../imports/P17Ch3P1-1/P17Ch3P1";
import P18Ch3P2 from "../imports/P18Ch3P2-1/P18Ch3P2";
import P19Ch3P3 from "../imports/P19Ch3P3-1/P19Ch3P3";
import P20Ch3P4 from "../imports/P20Ch3P4-1/P20Ch3P4";
import P21Ch3P5 from "../imports/P21Ch3P5/P21Ch3P5";
import P22P0201 from "../imports/P22P0201/P22P0201";
import P23P0202 from "../imports/P23P0202/P23P0202";
import P24Ch4P2 from "../imports/P24Ch4P2/P24Ch4P2";
import P25Ch4P3 from "../imports/P25Ch4P3/P25Ch4P3";
import P26Ch4P4 from "../imports/P26Ch4P4/P26Ch4P4";
import P27Ch4P5 from "../imports/P27Ch4P5/P27Ch4P5";
import P28Ch4P6 from "../imports/P28Ch4P6/P28Ch4P6";
import P29Ch5P1 from "../imports/P29Ch5P1/P29Ch5P1";
import P30Ch5P2 from "../imports/P30Ch5P2/P30Ch5P2";
import P31Ch5P3 from "../imports/P31Ch5P3/P31Ch5P3";
import P32Ch5P4 from "../imports/P32Ch5P4/P32Ch5P4";
import P33Ch5P5 from "../imports/P33Ch5P5/P33Ch5P5";
import P34Ch6P1 from "../imports/P34Ch6P1/P34Ch6P1";
import P35Ch6P2 from "../imports/P35Ch6P2/P35Ch6P2";
import P36Ch6P3 from "../imports/P36Ch6P3/P36Ch6P3";
import P37Ch6P4 from "../imports/P37Ch6P4/P37Ch6P4";
import P38Ch6P5 from "../imports/P38Ch6P5/P38Ch6P5";
import P42Ch7P3 from "../imports/P42Ch7P3/P42Ch7P3";
import P43Ch7P4 from "../imports/P43Ch7P4/P43Ch7P4";
import P44Ch7P5 from "../imports/P44Ch7P5/P44Ch7P5";
import InsertDataJourney from "../imports/InsertDataJourney/InsertDataJourney";
import P45Ch8P1 from "../imports/P45Ch8P1/P45Ch8P1";
import P46Ch8P2 from "../imports/P46Ch8P2/P46Ch8P2";
import P47Ch8P3 from "../imports/P47Ch8P3/P47Ch8P3";
import P48Ch8P4 from "../imports/P48Ch8P4/P48Ch8P4";
import P49Ch9P1 from "../imports/P49Ch9P1/P49Ch9P1";
import P50Ch9P2 from "../imports/P50Ch9P2/P50Ch9P2";
import P51Ch9P3 from "../imports/P51Ch9P3/P51Ch9P3";
import P52Ch10P1 from "../imports/P52Ch10P1/P52Ch10P1";
import P53Ch10P2 from "../imports/P53Ch10P2/P53Ch10P2";
import P54Ch11P1 from "../imports/P54Ch11P1/P54Ch11P1";
import P55Ch11P2 from "../imports/P55Ch11P2/P55Ch11P2";
import P56Ch11P3 from "../imports/P56Ch11P3/P56Ch11P3";
import P57Ch11P4 from "../imports/P57Ch11P4/P57Ch11P4";
import P58P0401 from "../imports/P58P0401/P58P0401";
import P59P0402 from "../imports/P59P0402/P59P0402";
import P60Ch12P2 from "../imports/P60Ch12P2/P60Ch12P2";
import P61Ch12P3 from "../imports/P61Ch12P3/P61Ch12P3";
import P62Ch12P4 from "../imports/P62Ch12P4/P62Ch12P4";
import P63Ch12P5 from "../imports/P63Ch12P5/P63Ch12P5";
import P64Ch12P6 from "../imports/P64Ch12P6/P64Ch12P6";
import P65Ch13P1 from "../imports/P65Ch13P1/P65Ch13P1";
import P66Ch13P2 from "../imports/P66Ch13P2/P66Ch13P2";
import P67Ch13P3 from "../imports/P67Ch13P3/P67Ch13P3";
import P68Ch13P4 from "../imports/P68Ch13P4/P68Ch13P4";
import P69Ch13P5 from "../imports/P69Ch13P5/P69Ch13P5";
import P70Ch14P1 from "../imports/P70Ch14P1/P70Ch14P1";
import P71Ch14P2 from "../imports/P71Ch14P2/P71Ch14P2";
import P72Ch14P3 from "../imports/P72Ch14P3/P72Ch14P3";
import P73Ch14P4 from "../imports/P73Ch14P4/P73Ch14P4";
import P74Ch14P5 from "../imports/P74Ch14P5/P74Ch14P5";
import P75P0501 from "../imports/P75P0501/P75P0501";
import P76P0502 from "../imports/P76P0502/P76P0502";
import P77Ch15P2 from "../imports/P77Ch15P2/P77Ch15P2";
import P78Ch15P3 from "../imports/P78Ch15P3/P78Ch15P3";
import P79Ch15P4 from "../imports/P79Ch15P4/P79Ch15P4";
import P80Ch15P5 from "../imports/P80Ch15P5/P80Ch15P5";
import P81Ch15P6 from "../imports/P81Ch15P6/P81Ch15P6";
import InsertRegionalAdvantage from "../imports/InsertRegionalAdvantage/InsertRegionalAdvantage";
import P82Ch15P7 from "../imports/P82Ch15P7/P82Ch15P7";
import InsertTacticalRoadmap from "../imports/InsertTacticalRoadmap/InsertTacticalRoadmap";
import P83Ch16P1 from "../imports/P83Ch16P1/P83Ch16P1";
import P84Ch16P2 from "../imports/P84Ch16P2/P84Ch16P2";
import P85Ch16P3 from "../imports/P85Ch16P3/P85Ch16P3";
import P86Ch16P4 from "../imports/P86Ch16P4/P86Ch16P4";
import P87Ch16P5 from "../imports/P87Ch16P5/P87Ch16P5";
import P88Ch16P6 from "../imports/P88Ch16P6/P88Ch16P6";
import P89Ch16P7 from "../imports/P89Ch16P7/P89Ch16P7";
import P90Ch16P8 from "../imports/P90Ch16P8/P90Ch16P8";
import InsertAppendixA from "../imports/InsertAppendixA/InsertAppendixA";
import InsertAppendixACont from "../imports/InsertAppendixACont/InsertAppendixACont";
import InsertAppendixB from "../imports/InsertAppendixB/InsertAppendixB";
import P91SourceNotes from "../imports/P91SourceNotes/P91SourceNotes";
import P92BackCover from "../imports/P92BackCover/P92BackCover";
import { BookNav } from "./components/BookNav";

type PageComponent = () => JSX.Element;

interface PageEntry {
  component: PageComponent;
  name: string;
}

const HIDE_GLOBAL_CHROME_FOR_PAGES = new Set<string>([
  "Cover",
  "Back Cover",
  "Part I - Divider",
  "Part I - Executive Brief",
  "Part II - Divider",
  "Part II - Executive Brief",
  "Part IV - Divider",
  "Part IV - Executive Brief",
  "Part V - Divider",
  "Part V - Executive Brief",
]);

function shouldShowGlobalChrome(page: PageEntry): boolean {
  return !HIDE_GLOBAL_CHROME_FOR_PAGES.has(page.name);
}

const CHAPTER_TITLES: Record<number, string> = {
  1: "The New Public-Sector AI Reality",
  2: "The Rise of the Intelligent Silo",
  3: "When Caution Becomes the Risk",
  4: "A Nation's Operating System",
  5: "The Sixth Pillar of National Independence",
  6: "The Semantic Constitution of the State",
  7: "Accountability Built In, Not Bolted On",
  8: "Context: Legitimate Intelligence",
  9: "One Truth, Many Lenses",
  10: "When Sectors Speak to Each Other",
  11: "The National Advantage of Compounding Intelligence",
  12: "Guided Acceleration: Five Phases",
  13: "Architecture Succeeds Through Institutional Will",
  14: "Locking Strategy into Contract",
  15: "A Ten-Point Agenda for Public-Sector AI",
  16: "A Decade Later: What Becomes Possible",
};

function getHeaderRightText(pageName: string): string {
  const chapterMatch = pageName.match(/Chapter\s+(\d+)/i);

  if (chapterMatch) {
    const chapterNumber = Number(chapterMatch[1]);
    const title = CHAPTER_TITLES[chapterNumber];
    if (title) {
      return title.toUpperCase();
    }
  }

  return pageName.replace(/ - Page \d+$/i, "").toUpperCase();
}

// Groups pages under one logical section and auto-generates continuation labels.
function flowSection(baseName: string, components: PageComponent[]): PageEntry[] {
  if (components.length <= 1) {
    return [{ component: components[0], name: baseName }];
  }

  return components.map((component, index) => ({
    component,
    name: `${baseName} (${index + 1}/${components.length})`,
  }));
}

// High-quality pages exported individually from Figma
const pages: PageEntry[] = [
  { component: Coverpage, name: "Cover" },
  { component: P2Toc, name: "Table of Contents" },
  { component: P3Preface1, name: "Preface - Page 1" },
  { component: P4Preface2, name: "Preface - Page 2" },
  { component: P5P0101, name: "Part I - Divider" },
  { component: P6P0102, name: "Part I - Executive Brief" },
  { component: P7Ch1P2, name: "Chapter 1 - Page 1" },
  { component: P8Ch1P3, name: "Chapter 1 - Page 2" },
  ...flowSection("Chapter 1 - Case Study Insert", [InsertCaseStudy]),
  { component: P9Ch1P4, name: "Chapter 1 - Page 3" },
  { component: P10Ch1P5, name: "Chapter 1 - Page 4" },
  { component: P11Ch1P6, name: "Chapter 1 - Page 5" },
  { component: P12Ch2P1, name: "Chapter 2 - Page 1" },
  { component: P13Ch2P2, name: "Chapter 2 - Page 2" },
  { component: P14Ch2P3, name: "Chapter 2 - Page 3" },
  { component: P15Ch2P4, name: "Chapter 2 - Page 4" },
  { component: P16Ch2P5, name: "Chapter 2 - Page 5" },
  { component: P17Ch3P1, name: "Chapter 3 - Page 1" },
  { component: P18Ch3P2, name: "Chapter 3 - Page 2" },
  { component: P19Ch3P3, name: "Chapter 3 - Page 3" },
  { component: P20Ch3P4, name: "Chapter 3 - Page 4" },
  { component: P21Ch3P5, name: "Chapter 3 - Page 5" },
  { component: P22P0201, name: "Part II - Divider" },
  { component: P23P0202, name: "Part II - Executive Brief" },
  { component: P24Ch4P2, name: "Chapter 4 - Page 1" },
  { component: P25Ch4P3, name: "Chapter 4 - Page 2" },
  { component: P26Ch4P4, name: "Chapter 4 - Page 3" },
  { component: P27Ch4P5, name: "Chapter 4 - Page 4" },
  { component: P28Ch4P6, name: "Chapter 4 - Page 5" },
  { component: P29Ch5P1, name: "Chapter 5 - Page 1" },
  { component: P30Ch5P2, name: "Chapter 5 - Page 2" },
  { component: P31Ch5P3, name: "Chapter 5 - Page 3" },
  { component: P32Ch5P4, name: "Chapter 5 - Page 4" },
  { component: P33Ch5P5, name: "Chapter 5 - Page 5" },
  { component: P34Ch6P1, name: "Chapter 6 - Page 1" },
  { component: P35Ch6P2, name: "Chapter 6 - Page 2" },
  { component: P36Ch6P3, name: "Chapter 6 - Page 3" },
  { component: P37Ch6P4, name: "Chapter 6 - Page 4" },
  { component: P38Ch6P5, name: "Chapter 6 - Page 5" },
  { component: P42Ch7P3, name: "Chapter 7 - Page 3" },
  { component: P43Ch7P4, name: "Chapter 7 - Page 4" },
  { component: P44Ch7P5, name: "Chapter 7 - Page 5" },
  ...flowSection("Part III - Data Journey Insert", [InsertDataJourney]),
  { component: P45Ch8P1, name: "Chapter 8 - Page 1" },
  { component: P46Ch8P2, name: "Chapter 8 - Page 2" },
  { component: P47Ch8P3, name: "Chapter 8 - Page 3" },
  { component: P48Ch8P4, name: "Chapter 8 - Page 4" },
  { component: P49Ch9P1, name: "Chapter 9 - Page 1" },
  { component: P50Ch9P2, name: "Chapter 9 - Page 2" },
  { component: P51Ch9P3, name: "Chapter 9 - Page 3" },
  { component: P52Ch10P1, name: "Chapter 10 - Page 1" },
  { component: P53Ch10P2, name: "Chapter 10 - Page 2" },
  { component: P54Ch11P1, name: "Chapter 11 - Page 1" },
  { component: P55Ch11P2, name: "Chapter 11 - Page 2" },
  { component: P56Ch11P3, name: "Chapter 11 - Page 3" },
  { component: P57Ch11P4, name: "Chapter 11 - Page 4" },
  { component: P58P0401, name: "Part IV - Divider" },
  { component: P59P0402, name: "Part IV - Executive Brief" },
  { component: P60Ch12P2, name: "Chapter 12 - Page 2" },
  { component: P61Ch12P3, name: "Chapter 12 - Page 3" },
  { component: P62Ch12P4, name: "Chapter 12 - Page 4" },
  { component: P63Ch12P5, name: "Chapter 12 - Page 5" },
  { component: P64Ch12P6, name: "Chapter 12 - Page 6" },
  { component: P65Ch13P1, name: "Chapter 13 - Page 1" },
  { component: P66Ch13P2, name: "Chapter 13 - Page 2" },
  { component: P67Ch13P3, name: "Chapter 13 - Page 3" },
  { component: P68Ch13P4, name: "Chapter 13 - Page 4" },
  { component: P69Ch13P5, name: "Chapter 13 - Page 5" },
  { component: P70Ch14P1, name: "Chapter 14 - Page 1" },
  { component: P71Ch14P2, name: "Chapter 14 - Page 2" },
  { component: P72Ch14P3, name: "Chapter 14 - Page 3" },
  { component: P73Ch14P4, name: "Chapter 14 - Page 4" },
  { component: P74Ch14P5, name: "Chapter 14 - Page 5" },
  { component: P75P0501, name: "Part V - Divider" },
  { component: P76P0502, name: "Part V - Executive Brief" },
  { component: P77Ch15P2, name: "Chapter 15 - Page 2" },
  { component: P78Ch15P3, name: "Chapter 15 - Page 3" },
  { component: P79Ch15P4, name: "Chapter 15 - Page 4" },
  { component: P80Ch15P5, name: "Chapter 15 - Page 5" },
  { component: P81Ch15P6, name: "Chapter 15 - Page 6" },
  ...flowSection("Chapter 15 - Regional Advantage Insert", [InsertRegionalAdvantage]),
  { component: P82Ch15P7, name: "Chapter 15 - Page 7" },
  ...flowSection("Tactical Roadmap Insert", [InsertTacticalRoadmap]),
  { component: P83Ch16P1, name: "Chapter 16 - Page 1" },
  { component: P84Ch16P2, name: "Chapter 16 - Page 2" },
  { component: P85Ch16P3, name: "Chapter 16 - Page 3" },
  { component: P86Ch16P4, name: "Chapter 16 - Page 4" },
  { component: P87Ch16P5, name: "Chapter 16 - Page 5" },
  { component: P88Ch16P6, name: "Chapter 16 - Page 6" },
  { component: P89Ch16P7, name: "Chapter 16 - Page 7" },
  { component: P90Ch16P8, name: "Chapter 16 - Page 8" },
  ...flowSection("Appendix A", [InsertAppendixA, InsertAppendixACont]),
  ...flowSection("Appendix B", [InsertAppendixB]),
  { component: P91SourceNotes, name: "Source Notes" },
  { component: P92BackCover, name: "Back Cover" },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  
  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };
  
  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const CurrentPageComponent = pages[currentPage].component;
  const currentPageEntry = pages[currentPage];
  const showGlobalChrome = shouldShowGlobalChrome(currentPageEntry);
  const headerRightText = getHeaderRightText(currentPageEntry.name);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-800 via-neutral-700 to-neutral-900 p-8">
      <div className="relative">
        {/* Book Container */}
        <div className="w-[420px] h-[595px] shadow-[0_20px_60px_rgba(0,0,0,0.6)] bg-white relative overflow-hidden">
          <CurrentPageComponent />

          {showGlobalChrome && (
            <>
              {/* Hide legacy per-page chrome so global frame is authoritative */}
              <div className="pointer-events-none absolute left-0 top-0 z-20 h-[36px] w-full bg-white" />
              <div className="pointer-events-none absolute left-0 top-[560px] z-20 h-[35px] w-full bg-white" />

              {/* Global Header/Footer frame aligned to page-24 style */}
              <div className="pointer-events-none absolute inset-0 z-30">
                <p
                  className="absolute left-[40px] top-[21px] h-[11px] text-[6px] leading-[normal] text-[#808080]"
                  style={{ fontFamily: "Public Sans" }}
                >
                  NATIONAL AI OPERATING SYSTEM
                </p>
                <p
                  className="absolute left-[380px] top-[21px] h-[12px] w-[150px] -translate-x-full text-right text-[6px] italic leading-[normal] text-[#808080]"
                  style={{ fontFamily: "Inria Serif" }}
                >
                  {headerRightText}
                </p>
                <div className="absolute left-[40px] top-[30px] h-px w-[340px] bg-[rgba(17,24,39,0.15)]" />

                <div className="absolute left-[40px] top-[567px] h-px w-[340px] bg-[rgba(17,24,39,0.15)]" />
                <p
                  className="absolute left-[375px] top-[572px] whitespace-nowrap text-[8px] leading-[normal] text-[#27375a]"
                  style={{ fontFamily: "Public Sans" }}
                >
                  {currentPage + 1}
                </p>
              </div>
            </>
          )}
        </div>
        
        {/* Navigation */}
        <BookNav
          currentPage={currentPage}
          totalPages={pages.length}
          onNext={handleNext}
          onPrev={handlePrev}
        />
        
        {/* Page Info */}
        <div className="absolute -top-12 left-0 right-0 text-center">
          <p className="text-neutral-300 text-sm">
            {pages[currentPage].name}
          </p>
        </div>
      </div>
    </div>
  );
}