import Link from "next/link";
import { FaTwitter, FaLinkedinIn, FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-white font-extrabold text-sm">M</span>
              </div>
              <span className="text-xl font-extrabold text-white">MimoCorp</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Empowering businesses with innovative digital solutions since 2020.
            </p>
            <div className="flex gap-2 mt-5">
              {[FaTwitter, FaLinkedinIn, FaGithub, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-blue-500/20 hover:text-blue-400 transition-all"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-3">
              {["About", "Careers", "Blog", "Press"].map((item) => (
                <li key={item}>
                  <Link href="/about" className="text-sm text-slate-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-3">
              {["Consulting", "Development", "Design", "Support"].map((item) => (
                <li key={item}>
                  <Link href="/services" className="text-sm text-slate-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>123 Business Ave</li>
              <li>San Francisco, CA 94102</li>
              <li className="pt-2">
                <a href="mailto:hello@mimocorp.com" className="hover:text-white transition-colors">
                  hello@mimocorp.com
                </a>
              </li>
              <li>
                <a href="tel:+14155551234" className="hover:text-white transition-colors">
                  (415) 555-1234
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} MimoCorp. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
