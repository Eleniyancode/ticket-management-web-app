import { useNavigate } from "react-router-dom";
import Button from "../../utils/Button";

export default function Hero() {
  const navigate = useNavigate();

  function handleNavigate(page) {
    navigate(`/${page}`);
  }
  return (
    <div className="h-[calc(100vh-80px)]  relative py-30 px-4">
      <div className="absolute inset-0 wavy-bg bg-cover bg-bottom"></div>
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#137fec]/20 rounded-full blur-2xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-[#137fec]/30 rounded-full blur-3xl"></div>
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tighter text-gray-900 dark:text-white">
          Streamline Your Support with TicketFlow
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300">
          The ultimate solution for managing customer support tickets
          efficiently and effectively. Say goodbye to chaos and hello to
          organized, timely responses.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Button
            onClick={() => handleNavigate("authentication")}
            style="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-background-light dark:bg-background-dark border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-400 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="truncate">Login</span>
          </Button>

          <Button
            onClick={() => handleNavigate("getStarted")}
            style="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[hsl(210,85%,50%)] dark:bg-background-dark border border-gray-300 dark:border-gray-700 text-white dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:text-black hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="truncate">Get Started</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
