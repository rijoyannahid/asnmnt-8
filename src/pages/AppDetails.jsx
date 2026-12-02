import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { appsData } from "../data/appsData";
import { formatNumber } from "../utils/formatNumber";
import { isAppInstalled, installAppToStorage } from "../utils/storage";
import { useToast } from "../context/ToastContext";
import AppNotFound from "../components/AppNotFound";
import iconDownloads from "../assets/icon-downloads.png";
import iconRatings from "../assets/icon-ratings.png";
import iconReview from "../assets/icon-review.png";

const AppDetails = () => {
  const { id } = useParams();
  const { showToast } = useToast();

  const app = appsData.find((item) => item.id === Number(id));
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (app) {
      setInstalled(isAppInstalled(app.id));
    }
  }, [app]);

  if (!app) {
    return <AppNotFound />;
  }

  const handleInstall = () => {
    if (installed) return;
    installAppToStorage(app.id);
    setInstalled(true);
    showToast(`"${app.title}" has been installed successfully!`, "success");
  };

  const chartData = [...app.ratings].reverse();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 pb-10 border-b border-gray-200">
        <div className="w-full md:w-72 lg:w-80 aspect-square bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center justify-center shrink-0">
          <img
            src={app.image}
            alt={app.title}
            className="w-full h-full object-contain rounded-lg"
          />
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div className="pb-6 border-b border-gray-200">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#001931] mb-2">
              {app.title}
            </h1>
            <p className="text-[#627382] text-sm sm:text-base">
              Developed by{" "}
              <span className="font-semibold text-[#632EE3]">
                {app.companyName}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-8 sm:gap-14 py-6">
            <div className="space-y-1.5">
              <img src={iconDownloads} alt="Downloads" className="w-7 h-7" />
              <p className="text-xs sm:text-sm text-[#627382]">Downloads</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#001931]">
                {formatNumber(app.downloads)}
              </p>
            </div>

            <div className="space-y-1.5">
              <img src={iconRatings} alt="Average Ratings" className="w-7 h-7" />
              <p className="text-xs sm:text-sm text-[#627382]">
                Average Ratings
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#001931]">
                {app.ratingAvg}
              </p>
            </div>

            <div className="space-y-1.5">
              <img src={iconReview} alt="Total Reviews" className="w-7 h-7" />
              <p className="text-xs sm:text-sm text-[#627382]">Total Reviews</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#001931]">
                {formatNumber(app.reviews)}
              </p>
            </div>
          </div>

          <div>
            <button
              onClick={handleInstall}
              disabled={installed}
              className={`px-7 py-3 rounded-md font-semibold text-base transition-all ${
                installed
                  ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                  : "bg-[#00D390] hover:bg-[#00ba7f] text-white cursor-pointer shadow-sm"
              }`}
            >
              {installed ? "Installed" : `Install Now (${app.size} MB)`}
            </button>
          </div>
        </div>
      </div>

      <div className="py-10 border-b border-gray-200">
        <h2 className="text-xl sm:text-2xl font-bold text-[#001931] mb-6">
          Ratings
        </h2>

        <div className="w-full h-72 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
                stroke="#E5E7EB"
              />
              <XAxis
                type="number"
                tick={{ fill: "#627382", fontSize: 13 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={65}
                tick={{ fill: "#627382", fontSize: 13 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(99, 46, 227, 0.06)" }}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #E5E7EB",
                }}
              />
              <Bar
                dataKey="count"
                fill="#FF8811"
                barSize={26}
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="pt-10">
        <h2 className="text-xl sm:text-2xl font-bold text-[#001931] mb-4">
          Description
        </h2>
        <div className="space-y-5 text-[#627382] text-sm sm:text-base leading-relaxed whitespace-pre-line">
          {app.description}
        </div>
      </div>
    </section>
  );
};

export default AppDetails;
