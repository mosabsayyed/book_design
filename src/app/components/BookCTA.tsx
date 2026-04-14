import { ShoppingCart, Gift, Download } from "lucide-react";
import { Button } from "./ui/button";

export function BookCTA() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-amber-600 via-orange-600 to-amber-700">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-4xl md:text-5xl mb-6">
          Start Your Journey to Simplicity Today
        </h2>
        <p className="text-xl text-amber-50 mb-12 max-w-2xl mx-auto">
          Join over 1 million readers who have discovered the transformative power of minimalist living
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <h3 className="text-xl mb-2">Hardcover</h3>
            <p className="text-3xl mb-2">$24.99</p>
            <p className="text-amber-100 text-sm">Free shipping on orders over $35</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="text-xl mb-2">eBook</h3>
            <p className="text-3xl mb-2">$14.99</p>
            <p className="text-amber-100 text-sm">Instant download, read anywhere</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Gift className="w-6 h-6" />
            </div>
            <h3 className="text-xl mb-2">Gift Edition</h3>
            <p className="text-3xl mb-2">$29.99</p>
            <p className="text-amber-100 text-sm">Premium packaging with bookmark</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button size="lg" className="bg-white text-amber-700 hover:bg-amber-50 px-10">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Order Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10 px-10"
          >
            Download Sample Chapter
          </Button>
        </div>

        <p className="text-amber-100 text-sm">
          30-day money-back guarantee • Available worldwide • Ships within 24 hours
        </p>
      </div>

      <footer className="mt-20 pt-12 border-t border-white/20 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 text-center md:text-left text-amber-50">
          <div>
            <p className="text-xl text-white mb-3">The Art of Minimalist Living</p>
            <p className="text-sm">© 2026 Sarah Anderson</p>
          </div>
          <div>
            <p className="text-white mb-3">Quick Links</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <p className="text-white mb-3">Resources</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Workshops</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
            </ul>
          </div>
          <div>
            <p className="text-white mb-3">Connect</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Newsletter</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </section>
  );
}
