import { Star, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function BookHero() {
  return (
    <section className="relative bg-gradient-to-br from-amber-50 via-neutral-50 to-orange-50 py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Book Cover */}
          <div className="flex justify-center md:justify-end">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-orange-500 rounded-lg opacity-20 blur-2xl group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white p-2 rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1519764340700-3db40311f21e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXJkY292ZXIlMjBib29rJTIwY292ZXIlMjBlbGVnYW50JTIwZGVzaWdufGVufDF8fHx8MTc3NDk5ODM0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="The Art of Minimalist Living book cover"
                  className="w-80 h-auto rounded shadow-xl"
                />
              </div>
            </div>
          </div>

          {/* Book Info */}
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-sm">
              Bestseller
            </div>
            
            <h1 className="text-5xl md:text-6xl text-neutral-900 leading-tight">
              The Art of<br />
              <span className="text-amber-600">Minimalist Living</span>
            </h1>
            
            <p className="text-xl text-neutral-700">
              by <span className="font-medium">Sarah Anderson</span>
            </p>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-neutral-600">4.8 (2,341 reviews)</span>
            </div>

            <p className="text-lg text-neutral-600 leading-relaxed">
              Discover the transformative power of simplicity and learn how to declutter your life, 
              find inner peace, and create space for what truly matters.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Buy Now - $24.99
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-300">
                Read Sample
              </Button>
            </div>

            <div className="flex gap-8 pt-4 text-sm text-neutral-600">
              <div>
                <p className="font-medium text-neutral-900">Format</p>
                <p>Hardcover, eBook, Audio</p>
              </div>
              <div>
                <p className="font-medium text-neutral-900">Pages</p>
                <p>342</p>
              </div>
              <div>
                <p className="font-medium text-neutral-900">Published</p>
                <p>March 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
