import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";
import AppCard from "../components/AppCard";
import { appsData } from "../data/appsData";

const Home = () => {
  const trendingApps = appsData.slice(0, 8);

  return (
    <div>
      <section className="pt-14 sm:pt-20 px-4 text-center max-w-5xl mx-auto">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-[#001931] leading-tight mb-5">
          We Build <br />
          <span className="gradient-text">Productive</span> Apps
        </h1>
        <p className="text-[#627382] text-sm sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <a
            href="https://play.google.com/store/apps"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white border border-gray-200 px-5 py-3 rounded-lg flex items-center gap-2.5 font-semibold text-[#001931] hover:shadow-md transition-shadow"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.15c0-.517.224-.992.61-1.336z"
              />
              <path
                fill="#34A853"
                d="M17.227 8.566L13.793 12l3.434 3.434 3.88-2.226c.88-.505.88-1.91 0-2.416z"
              />
              <path
                fill="#FBBC05"
                d="M3.61 22.186L13.793 12l3.434 3.434-12.16 6.976c-.562.323-1.158.18-1.457-.224z"
              />
              <path
                fill="#EA4335"
                d="M17.227 8.566L5.067 1.59c-.562-.323-1.158-.18-1.457.224L13.793 12z"
              />
            </svg>
            <span>Google Play</span>
          </a>

          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white border border-gray-200 px-5 py-3 rounded-lg flex items-center gap-2.5 font-semibold text-[#001931] hover:shadow-md transition-shadow"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <rect width="24" height="24" rx="5" fill="#0D96F6" />
              <path
                fill="#FFFFFF"
                d="M12 4.5l4.8 8.3h-2.1L12 8.1l-2.7 4.7H7.2L12 4.5zm-5.5 10h11l1.1 2h-13.2l1.1-2z"
              />
            </svg>
            <span>App Store</span>
          </a>
        </div>

        <div className="flex justify-center">
          <img
            src={heroImg}
            alt="HERO.IO App Preview"
            className="w-full max-w-2xl h-auto object-contain"
          />
        </div>
      </section>

      <section className="gradient-bg text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-10">
            Trusted By Millions, Built For You
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-2">
              <p className="text-sm text-purple-100">Total Downloads</p>
              <p className="text-4xl sm:text-5xl font-extrabold">29.6M</p>
              <p className="text-xs sm:text-sm text-purple-100">
                21% More Than Last Month
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-purple-100">Total Reviews</p>
              <p className="text-4xl sm:text-5xl font-extrabold">906K</p>
              <p className="text-xs sm:text-sm text-purple-100">
                46% More Than Last Month
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-purple-100">Active Apps</p>
              <p className="text-4xl sm:text-5xl font-extrabold">132+</p>
              <p className="text-xs sm:text-sm text-purple-100">
                31 More Will Launch
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#001931] mb-3">
            Trending Apps
          </h2>
          <p className="text-[#627382] text-sm sm:text-base">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trendingApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/apps"
            className="inline-block gradient-bg text-white font-semibold px-8 py-3 rounded-md hover:opacity-90 transition-opacity shadow-sm"
          >
            Show All
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
