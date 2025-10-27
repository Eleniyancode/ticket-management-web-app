import Button from "../../utils/Button";
import { useNavigate } from "react-router-dom";
export default function Navigation({ user, setUser }) {
  const navigate = useNavigate();

  function handleNavigate(e, page) {
    e.preventDefault();
    navigate(`/${page}`);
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
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#D0D7E0] dark:border-gray-700 px-10 py-3 bg-white dark:bg-background-dark">
        <div className="flex items-center gap-8">
          <div className="flex gap-6 justify-center items-center text-[#137fec]">
            <div onClick={(e) => handleNavigate(e, "/")} className="size-8">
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
          <div className="flex items-center gap-9">
            <a
              onClick={(e) => handleNavigate(e, "dashboard")}
              className="text-[#111418] dark:text-gray-300 text-sm font-medium leading-normal"
              href="#"
            >
              Dashboard
            </a>
            <a
              className="text-[#4A90E2] text-sm font-bold leading-normal"
              href="#"
            >
              Tickets
            </a>
          </div>
        </div>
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
