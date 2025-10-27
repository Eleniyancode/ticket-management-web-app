import { useNavigate } from "react-router-dom";
import Button from "../../utils/Button";

export default function Header() {
  const navigate = useNavigate();

  function handleNavigate(page) {
    navigate(`/${page}`);
  }

  return (
    <div className="flex justify-between py-4">
      <div
        onClick={() => navigate("/")}
        className="flex gap-6 justify-center items-center text-[#137fec] cursor-pointer"
      >
        <div className="size-8">
          <svg
            fill="none"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z"
              fill="currentColor"
              fillRule="evenodd"
            ></path>
          </svg>
        </div>
        <h1 className="font-bold text-black text-2xl">TicketFlow</h1>
      </div>
      <div className="flex gap-6">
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
  );
}
