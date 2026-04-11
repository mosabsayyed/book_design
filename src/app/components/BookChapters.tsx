import { Check } from "lucide-react";

export function BookChapters() {
  const chapters = [
    {
      number: "01",
      title: "The Philosophy of Less",
      description: "Understanding why less is truly more and the science behind simplicity"
    },
    {
      number: "02",
      title: "Decluttering Your Space",
      description: "Practical steps to create a home that nurtures peace and clarity"
    },
    {
      number: "03",
      title: "Mindful Consumption",
      description: "Learning to make intentional choices about what enters your life"
    },
    {
      number: "04",
      title: "Digital Minimalism",
      description: "Reclaiming your attention in an age of constant connectivity"
    },
    {
      number: "05",
      title: "Simplifying Relationships",
      description: "Cultivating deeper connections by letting go of superficial ones"
    },
    {
      number: "06",
      title: "Time & Energy Management",
      description: "Protecting your most valuable resources through conscious living"
    },
    {
      number: "07",
      title: "Finding Your Purpose",
      description: "Discovering what truly matters when the noise is cleared away"
    },
    {
      number: "08",
      title: "Sustaining Simplicity",
      description: "Building lasting habits that keep your life aligned and intentional"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-neutral-900 mb-4">
            Inside the Book
          </h2>
          <p className="text-xl text-neutral-600">
            Eight transformative chapters to guide your journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {chapters.map((chapter, index) => (
            <div
              key={index}
              className="group p-6 bg-neutral-50 rounded-xl hover:bg-amber-50 transition-all duration-300 border border-transparent hover:border-amber-200"
            >
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-white group-hover:bg-amber-100 rounded-lg flex items-center justify-center border-2 border-neutral-200 group-hover:border-amber-300 transition-colors">
                    <span className="text-xl text-neutral-700 group-hover:text-amber-700">
                      {chapter.number}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl text-neutral-900 mb-2">
                    {chapter.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {chapter.description}
                  </p>
                </div>
                <div className="flex-shrink-0 pt-2">
                  <Check className="w-5 h-5 text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto bg-neutral-50 rounded-2xl p-8 border border-neutral-200">
          <h3 className="text-2xl text-neutral-900 mb-4 text-center">
            Bonus Content Included
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-neutral-900 mb-1">30-Day Challenge Guide</p>
                <p className="text-sm text-neutral-600">Daily exercises to implement minimalist principles</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-neutral-900 mb-1">Decluttering Worksheets</p>
                <p className="text-sm text-neutral-600">Printable templates for every room in your home</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-neutral-900 mb-1">Resource Library</p>
                <p className="text-sm text-neutral-600">Curated list of tools and apps for simple living</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-neutral-900 mb-1">Author Q&A Access</p>
                <p className="text-sm text-neutral-600">Exclusive online community with Sarah</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
