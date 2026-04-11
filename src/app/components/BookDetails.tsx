import { Lightbulb, Heart, Compass } from "lucide-react";

export function BookDetails() {
  const features = [
    {
      icon: Lightbulb,
      title: "Practical Wisdom",
      description: "Evidence-based strategies and actionable insights you can implement immediately in your daily life."
    },
    {
      icon: Heart,
      title: "Mindful Approach",
      description: "Learn to cultivate awareness and intentionality in every aspect of your life and relationships."
    },
    {
      icon: Compass,
      title: "Life Guidance",
      description: "Navigate through life's complexities with clarity and purpose using time-tested principles."
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-neutral-900 mb-4">
            What You'll Discover
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            A comprehensive guide to living with intention, simplicity, and purpose
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-8 bg-neutral-50 rounded-xl hover:bg-amber-50 transition-colors duration-300 group"
              >
                <div className="w-14 h-14 bg-amber-100 group-hover:bg-amber-200 rounded-lg flex items-center justify-center mb-6 transition-colors">
                  <Icon className="w-7 h-7 text-amber-700" />
                </div>
                <h3 className="text-xl text-neutral-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl mb-4">
                About the Author
              </h3>
              <p className="text-amber-50 leading-relaxed mb-4">
                Sarah Anderson is a renowned lifestyle designer, minimalism advocate, and bestselling author. 
                With over 15 years of experience helping people transform their lives through simplicity, 
                her work has been featured in major publications worldwide.
              </p>
              <p className="text-amber-50 leading-relaxed">
                She holds a degree in Psychology and has dedicated her career to understanding the 
                intersection of space, possessions, and human happiness.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <p className="text-5xl mb-2">5</p>
                <p className="text-amber-100">Books Published</p>
              </div>
              <div>
                <p className="text-5xl mb-2">1M+</p>
                <p className="text-amber-100">Readers Worldwide</p>
              </div>
              <div>
                <p className="text-5xl mb-2">15</p>
                <p className="text-amber-100">Years Experience</p>
              </div>
              <div>
                <p className="text-5xl mb-2">50+</p>
                <p className="text-amber-100">Countries Reached</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
