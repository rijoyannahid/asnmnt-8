import { useNavigate } from "react-router-dom";
import error404Img from "../assets/Error-404.png";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <img
        src={error404Img}
        alt="404 Not Found"
        className="w-72 sm:w-96 h-auto mb-8 object-contain"
      />
      <h1 className="text-3xl sm:text-4xl font-bold text-[#001931] mb-3">
        Oops, page not found!
      </h1>
      <p className="text-[#627382] text-sm sm:text-base mb-6">
        The page you are looking for is not available.
      </p>
      <button
        onClick={() => navigate(-1)}
        className="gradient-bg text-white font-semibold px-7 py-2.5 rounded-md hover:opacity-90 transition-opacity cursor-pointer"
      >
        Go Back!
      </button>
    </div>
  );
};

export default NotFound;
