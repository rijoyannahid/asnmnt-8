import { Link } from "react-router-dom";
import iconDownloads from "../assets/icon-downloads.png";
import iconRatings from "../assets/icon-ratings.png";
import { formatNumber } from "../utils/formatNumber";

const AppCard = ({ app }) => {
  return (
    <Link
      to={`/apps/${app.id}`}
      className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between border border-gray-100"
    >
      <div>
        <div className="bg-[#F5F5F5] rounded-xl aspect-square overflow-hidden flex items-center justify-center mb-4 p-4">
          <img
            src={app.image}
            alt={app.title}
            className="w-full h-full object-contain rounded-lg"
          />
        </div>
        <h3 className="text-base font-semibold text-[#001931] line-clamp-1 mb-3">
          {app.title}
        </h3>
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="inline-flex items-center gap-1.5 bg-[#F1F5E8] text-[#00D390] text-xs font-semibold px-2.5 py-1.5 rounded-md">
          <img src={iconDownloads} alt="downloads" className="w-3.5 h-3.5" />
          {formatNumber(app.downloads)}
        </span>

        <span className="inline-flex items-center gap-1.5 bg-[#FFF0E1] text-[#FF8811] text-xs font-semibold px-2.5 py-1.5 rounded-md">
          <img src={iconRatings} alt="rating" className="w-3.5 h-3.5" />
          {app.ratingAvg}
        </span>
      </div>
    </Link>
  );
};

export default AppCard;
