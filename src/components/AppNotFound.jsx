import { useNavigate } from "react-router-dom";
import appErrorImg from "../assets/App-Error.png";

const AppNotFound = ({
  title = "OPPS!! APP NOT FOUND",
  subtitle = "The App you are requesting is not found on our system. please try another apps",
  buttonText = "Go Back!",
  onButtonClick,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      navigate("/apps");
    }
  };

  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <img
        src={appErrorImg}
        alt="App Not Found"
        className="w-72 sm:w-80 h-auto mb-8 object-contain"
      />
      <h1 className="text-3xl sm:text-4xl font-bold text-[#001931] mb-3 uppercase tracking-tight">
        {title}
      </h1>
      <p className="text-[#627382] text-sm sm:text-base max-w-md mb-6">
        {subtitle}
      </p>
      <button
        onClick={handleClick}
        className="gradient-bg text-white font-semibold px-7 py-2.5 rounded-md hover:opacity-90 transition-opacity cursor-pointer"
      >
        {buttonText}
      </button>
    </div>
  );
};

export default AppNotFound;
