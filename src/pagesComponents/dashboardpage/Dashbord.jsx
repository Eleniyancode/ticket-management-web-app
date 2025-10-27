import { useNavigate } from "react-router-dom";

export default function Dashbord() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  console.log(user);
  // If no user data (e.g., direct access), redirect to login

  if (!user) navigate("/");

  const openTickets = user.tickets.filter((ticket) => ticket.status === "open");
  const closedTickets = user.tickets.filter(
    (ticket) => ticket.status === "closed"
  );
  const inProgressTickets = user.tickets.filter(
    (ticket) => ticket.status === "inprogress"
  );

  return (
    <>
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="flex flex-wrap justify-between gap-4 mb-8">
          <div className="flex min-w-72 flex-col gap-2">
            <h1 className="text-4xl font-black leading-tight tracking-tighter text-text-light dark:text-text-dark">
              Dashboard
            </h1>
            <p className="text-base font-normal leading-normal text-text-secondary-light dark:text-text-secondary-dark">
              {`Welcome ${user.fullName}`}, A quick overview of your tickets
              statistics.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-background-light dark:bg-card-background-dark border border-gray-200 dark:border-gray-700">
            <p className="text-base font-medium leading-normal text-text-secondary-light dark:text-text-secondary-dark">
              Total Tickets
            </p>
            <p className="text-4xl font-bold leading-tight tracking-tight text-text-light dark:text-text-dark">
              {user.tickets.length}
            </p>
          </div>
          <div
            onClick={() => navigate("/ticket")}
            className="flex flex-col gap-2 rounded-xl p-6 bg-card-background-light dark:bg-card-background-dark border border-gray-200 dark:border-gray-700"
          >
            <p className="text-base font-medium leading-normal text-text-secondary-light dark:text-text-secondary-dark">
              Open Tickets
            </p>
            <p className="text-4xl font-bold leading-tight tracking-tight text-text-light dark:text-text-dark">
              {openTickets.length}
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-background-light dark:bg-card-background-dark border border-gray-200 dark:border-gray-700">
            <p className="text-base font-medium leading-normal text-text-secondary-light dark:text-text-secondary-dark">
              Resolved Tickets
            </p>
            <p className="text-4xl font-bold leading-tight tracking-tight text-text-light dark:text-text-dark">
              {closedTickets.length}
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-background-light dark:bg-card-background-dark border border-gray-200 dark:border-gray-700">
            <p className="text-base font-medium leading-normal text-text-secondary-light dark:text-text-secondary-dark">
              Tickets In-Progress
            </p>
            <p className="text-4xl font-bold leading-tight tracking-tight text-text-light dark:text-text-dark">
              {inProgressTickets.length}
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
