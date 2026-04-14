import { Star, Quote } from "lucide-react";

export function BookReviews() {
  const reviews = [
    {
      name: "Emily Rodriguez",
      role: "Life Coach",
      rating: 5,
      text: "This book fundamentally changed how I approach life. Sarah's writing is both poetic and practical, offering wisdom that's rare in today's world.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily"
    },
    {
      name: "Michael Chen",
      role: "Entrepreneur",
      rating: 5,
      text: "As someone who struggled with overwhelm, this book was exactly what I needed. The strategies are simple yet profound. Highly recommended!",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
    },
    {
      name: "Jessica Martinez",
      role: "Interior Designer",
      rating: 5,
      text: "A masterpiece on minimalism. Sarah doesn't just talk about decluttering physical space, but mental and emotional space too. Transformative!",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica"
    }
  ];

  return (
    <section className="py-20 px-6 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-neutral-900 mb-4">
            What Readers Are Saying
          </h2>
          <p className="text-xl text-neutral-600">
            Join thousands who have transformed their lives
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-amber-200" />
              
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-14 h-14 rounded-full bg-neutral-100"
                />
                <div>
                  <p className="text-neutral-900">{review.name}</p>
                  <p className="text-sm text-neutral-500">{review.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-neutral-600 leading-relaxed relative z-10">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-sm">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-neutral-700">
              Based on <strong>2,341 reviews</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
