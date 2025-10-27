import Button from "../../utils/Button";
import { useNavigate } from "react-router-dom";

export default function Navigation({ setUser }) {
  const navigate = useNavigate("");

  const user = JSON.parse(localStorage.getItem("user"));

  function handleNavigation(e) {
    e.preventDefault();

    navigate("/ticket");
  }

  const handleLogout = () => {
    // Clear user from state
    setUser(null);

    // Remove from localStorage if you’re using persistence
    localStorage.removeItem("user");

    // Navigate back to homepage
    navigate("/");
  };
  return (
    <>
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-700 px-4 sm:px-10 py-3">
        <div className="flex items-center gap-4 text-text-light dark:text-text-dark">
          <div className="size-6 text-primary">
            <svg
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M21.41 11.58l-9-9A2 2 0 0011 2H4a2 2 0 00-2 2v7a2 2 0 00.59 1.42l9 9a2 2 0 002.82 0l7-7a2 2 0 000-2.84zM6.5 8.5A1.5 1.5 0 118 7a1.5 1.5 0 01-1.5 1.5z"></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-tight">
            TicketFlow
          </h2>
          <a
            class="text-sm font-medium leading-normal text-gray-400 dark:text-text-secondary-dark hover:text-blue-400 dark:hover:text-primary"
            href="#"
            onClick={(e) => handleNavigation(e)}
          >
            Ticket Management
          </a>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex flex-1 justify-end items-center gap-4">
            <div className="relative">
              <button className="flex items-center gap-2">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCBqgQRHChFfBvDa5h1Se6SZfsCiSAhxmNg43btvH1PuRkMuhXmTLi0WiQkgFo_S1JtBJbJIjrvi1v3wELf-fTdHiV8jGkOT7Q_7nWQBpGXb5aDuPKZ5jn9C3of24PBwavQzZPeVdmznYmREjpmspeqk0TXz5LgZsVsSDtBxiOYgQLTaVfdf1deBeWO2tL94crvMfYAFHJyL_UBOxkhJiTH-VFx4d0rPNwaBpf8pJYI_gDMP1htFqW00n_kfowQyZLnJooNrCLVxno')]"
                  data-alt="User avatar"
                ></div>
                <span className="text-[#111418] dark:text-white text-sm font-medium">
                  {user.fullName}
                </span>
              </button>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            style="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-background-light dark:bg-background-dark border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-400 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="truncate">Logout</span>
          </Button>
        </div>
      </header>
    </>
  );
}
