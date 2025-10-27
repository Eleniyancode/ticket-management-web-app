import Button from "../../utils/Button";
import { useNavigate } from "react-router-dom";

export default function CTA() {
  const navigate = useNavigate();

  function handleNavigate(page) {
    navigate(`/${page}`);
  }

  return (
    <>
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Sign up today and take the first step towards a more organized and
            efficient support system.
          </p>
          <div className="mt-8 flex justify-center">
            <Button
              onClick={() => handleNavigate("getStarted")}
              style="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[hsl(210,85%,50%)] dark:bg-background-dark border border-gray-300 dark:border-gray-700 text-white dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:text-black hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="truncate">Get Started</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
