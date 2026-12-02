import { Link } from "react-router-dom";
import logoImg from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#001931] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="space-y-3 max-w-sm">
            <Link to="/" className="flex items-center gap-2.5">
              <img src={logoImg} alt="HERO.IO" className="w-9 h-9 object-contain" />
              <span className="text-xl font-bold tracking-wide text-white">
                HERO.IO
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Crafting innovative productivity apps designed to make everyday life
              simpler, smarter, and more impactful.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-gray-300">
            <Link to="/" className="hover:text-[#9F62F2] transition-colors">
              Home
            </Link>
            <Link to="/apps" className="hover:text-[#9F62F2] transition-colors">
              All Apps
            </Link>
            <Link to="/installation" className="hover:text-[#9F62F2] transition-colors">
              My Installation
            </Link>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-3">Social Links</h4>
            <div className="flex items-center gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-8 h-8 rounded-full bg-white text-[#001931] flex items-center justify-center hover:bg-[#9F62F2] hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-white text-[#001931] flex items-center justify-center hover:bg-[#9F62F2] hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-white text-[#001931] flex items-center justify-center hover:bg-[#9F62F2] hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-300 pt-6">
          Copyright © 2025 - All right reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
