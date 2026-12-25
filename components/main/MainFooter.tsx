import { Zap, Camera, Share2, Mail } from "lucide-react";

export function MainFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
          {/* Brand Column */}
          <div className="space-y-4">
            <a className="inline-flex items-center gap-2.5" href="#">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white">
                <Zap size={17} />
              </span>
              <span className="text-lg font-bold text-white tracking-tight">
                NexusShop
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your trusted destination for modern consumer electronics, studio
              audio, smart wearables, and everyday tech accessories.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#featured"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#categories"
                >
                  Categories
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#deals"
                >
                  Deals
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#"
                >
                  Track Your Order
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#"
                >
                  Returns &amp; Warranty
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Shopping Information */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Shopping Information
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#"
                >
                  Shipping &amp; Delivery
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#"
                >
                  Payment Methods
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors duration-200"
                  href="#"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Social Media Icons */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2026 NexusShop. All rights reserved.
          </p>
          <div className="flex items-center gap-2.5">
            <a
              aria-label="Instagram"
              className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors duration-200"
              href="#"
            >
              <Camera size={16} />
            </a>
            <a
              aria-label="Share"
              className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors duration-200"
              href="#"
            >
              <Share2 size={16} />
            </a>
            <a
              aria-label="Email"
              className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors duration-200"
              href="#"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
