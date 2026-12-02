import logoImg from "../assets/logo.png";

const LoadingSpinner = ({ fullScreen = false }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${
        fullScreen ? "min-h-[60vh]" : "py-20"
      }`}
    >
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border-4 border-purple-200 border-t-[#632EE3] animate-spin" />
        <img
          src={logoImg}
          alt="Loading"
          className="w-8 h-8 object-contain absolute animate-pulse"
        />
      </div>
      <p className="text-sm font-semibold tracking-wide text-[#627382] animate-pulse">
        Loading...
      </p>
    </div>
  );
};

export default LoadingSpinner;
