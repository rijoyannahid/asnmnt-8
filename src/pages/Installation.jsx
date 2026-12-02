import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { appsData } from "../data/appsData";
import {
  getInstalledAppIds,
  uninstallAppFromStorage,
} from "../utils/storage";
import { formatNumber } from "../utils/formatNumber";
import { useToast } from "../context/ToastContext";
import iconDownloads from "../assets/icon-downloads.png";
import iconRatings from "../assets/icon-ratings.png";

const Installation = () => {
  const { showToast } = useToast();
  const [installedIds, setInstalledIds] = useState([]);
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    setInstalledIds(getInstalledAppIds());
  }, []);

  const installedApps = useMemo(() => {
    const list = appsData.filter((app) => installedIds.includes(app.id));

    if (sortOrder === "high-low") {
      return [...list].sort((a, b) => b.downloads - a.downloads);
    }
    if (sortOrder === "low-high") {
      return [...list].sort((a, b) => a.downloads - b.downloads);
    }
    return list;
  }, [installedIds, sortOrder]);

  const handleUninstall = (app) => {
    uninstallAppFromStorage(app.id);
    setInstalledIds((prev) => prev.filter((id) => id !== app.id));
    showToast(`"${app.title}" has been uninstalled.`, "info");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 min-h-[70vh]">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-5xl font-bold text-[#001931] mb-3">
          Your Installed Apps
        </h1>
        <p className="text-[#627382] text-sm sm:text-base">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-[#001931]">
          {installedApps.length} Apps Found
        </h2>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="bg-white border border-gray-300 rounded-md px-4 py-2 text-sm text-[#627382] font-medium focus:outline-none focus:border-[#632EE3] cursor-pointer"
        >
          <option value="default">Sort By Downloads</option>
          <option value="high-low">High-Low</option>
          <option value="low-high">Low-High</option>
        </select>
      </div>

      {installedApps.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center border border-gray-100 shadow-sm mt-6">
          <h3 className="text-xl font-bold text-[#001931] mb-2">
            No Apps Installed Yet
          </h3>
          <p className="text-[#627382] text-sm mb-6">
            Explore our applications and install your favorite productivity tools.
          </p>
          <Link
            to="/apps"
            className="inline-block gradient-bg text-white font-semibold px-6 py-2.5 rounded-md hover:opacity-90 transition-opacity"
          >
            Browse Apps
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {installedApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-xl p-4 sm:p-5 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <Link
                  to={`/apps/${app.id}`}
                  className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F5F5F5] rounded-xl p-2 flex items-center justify-center shrink-0"
                >
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </Link>

                <div>
                  <Link
                    to={`/apps/${app.id}`}
                    className="text-base sm:text-lg font-semibold text-[#001931] hover:text-[#632EE3] transition-colors"
                  >
                    {app.title}
                  </Link>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-xs sm:text-sm font-medium">
                    <span className="inline-flex items-center gap-1 text-[#00D390]">
                      <img src={iconDownloads} alt="downloads" className="w-3.5 h-3.5" />
                      {formatNumber(app.downloads)}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[#FF8811]">
                      <img src={iconRatings} alt="rating" className="w-3.5 h-3.5" />
                      {app.ratingAvg}
                    </span>

                    <span className="text-[#627382]">{app.size} MB</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleUninstall(app)}
                className="w-full sm:w-auto bg-[#00D390] hover:bg-[#00ba7f] text-white font-semibold px-5 py-2.5 rounded-md text-sm transition-colors cursor-pointer"
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Installation;
