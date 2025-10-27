export default function EditTicket({
  toggleCreateTicketForm,
  onToggelForm,
  onCreateTicket,
  status,
  setStatus,
  description,
  setDescription,
  title,
  setTitle,
  isUpdating,
  onUpdating,
  ticket,
  onDelete,
}) {
  return (
    <>
      {toggleCreateTicketForm && (
        <main className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8">
          <form className="flex flex-col gap-6 h-full">
            <div className="flex justify-between items-center">
              <h2 className="text-[#111418] dark:text-white text-2xl font-bold">
                Create New Ticket
              </h2>
              {/* <button
                className="text-red-600 hover:text-red-800 dark:text-red-500 dark:hover:text-red-400 font-bold flex items-center gap-2 py-2 px-3 rounded-lg bg-red-100 dark:bg-red-900/30"
                type="button"
              >
                <span className="material-symbols-outlined"></span>
                Delete Ticket
              </button> */}
            </div>
            <div>
              <label
                className="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
                for="title"
              >
                Title
              </label>
              <input
                className="form-input block w-full rounded-lg p-2 border-[#D0D7E0] border-2 dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
                id="title"
                name="title"
                required=""
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <p className="text-red-600 text-xs mt-1 hidden">
                Title is required.
              </p>
            </div>
            <div>
              <label
                className="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
                for="description"
              >
                Description
              </label>
              <textarea
                className="form-textarea block w-full p-2 rounded-lg border-[#D0D7E0] border-2 dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
                id="description"
                name="description"
                rows="6"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              >
                {/* User is unable to login with their credentials. Getting an
                'Invalid username or password' error, even though the
                credentials are correct. Tested on multiple browsers. */}
              </textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  className="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
                  for="status"
                >
                  Status
                </label>
                <select
                  className="form-select block w-full rounded-lg p-3 border-[#D0D7d1] border-2 dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
                  id="status"
                  name="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value={"open"}>Open</option>
                  <option value={"inprogress"}>In-progress</option>
                  <option value={"closed"}>Closed</option>
                </select>
              </div>
            </div>

            <div className="mt-auto pt-6 flex justify-end gap-4 border-t border-[#D0D7E0] dark:border-gray-700">
              <button
                onClick={() => onToggelForm(false)}
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-gray-600 text-[#111418] dark:text-white text-sm font-bold leading-normal tracking-[0.015em]"
                type="button"
              >
                <span className="truncate">Cancel</span>
              </button>
              <button
                onClick={(e) => onCreateTicket(e, title, description, status)}
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#4A90E2] text-white text-sm font-bold leading-normal tracking-[0.015em]"
                type="submit"
              >
                <span className="truncate">Create Ticket</span>
              </button>
            </div>
          </form>
        </main>
      )}

      {isUpdating && (
        <main className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8">
          <form className="flex flex-col gap-6 h-full">
            <div className="flex justify-between items-center">
              <h2 className="text-[#111418] dark:text-white text-2xl font-bold">
                Edit Ticket #{ticket.id}
              </h2>
              <button
                onClick={() => onDelete(ticket.id)}
                className="text-red-600 hover:text-red-800 dark:text-red-500 dark:hover:text-red-400 font-bold flex items-center gap-2 py-2 px-3 rounded-lg bg-red-100 dark:bg-red-900/30"
                type="button"
              >
                <span className="material-symbols-outlined"></span>
                Delete Ticket
              </button>
            </div>
            <div>
              <label
                className="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
                for="title"
              >
                Title
              </label>
              <input
                className="form-input block w-full rounded-lg p-2 border-[#D0D7E0] border-2 dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
                id="title"
                name="title"
                required=""
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <p className="text-red-600 text-xs mt-1 hidden">{ticket.title}</p>
            </div>
            <div>
              <label
                className="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
                for="description"
              >
                Description
              </label>
              <textarea
                className="form-textarea block w-full p-2 rounded-lg border-[#D0D7E0] border-2 dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
                id="description"
                name="description"
                rows="6"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              >
                {ticket.description}
                {/* User is unable to login with their credentials. Getting an
                'Invalid username or password' error, even though the
                credentials are correct. Tested on multiple browsers. */}
              </textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  className="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
                  for="status"
                >
                  Status
                </label>
                <select
                  className="form-select block w-full rounded-lg p-3 border-[#D0D7d1] border-2 dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
                  id="status"
                  name="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value={"open"}>Open</option>
                  <option value={"inprogress"}>In-progress</option>
                  <option value={"closed"}>Closed</option>
                </select>
              </div>
            </div>

            <div className="mt-auto pt-6 flex justify-end gap-4 border-t border-[#D0D7E0] dark:border-gray-700">
              <button
                onClick={() => isUpdating(false)}
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-gray-600 text-[#111418] dark:text-white text-sm font-bold leading-normal tracking-[0.015em]"
                type="button"
              >
                <span className="truncate">Cancel</span>
              </button>
              <button
                onClick={(e) =>
                  onUpdating(e, ticket.id, title, description, status)
                }
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#4A90E2] text-white text-sm font-bold leading-normal tracking-[0.015em]"
                type="submit"
              >
                <span className="truncate">Update Ticket</span>
              </button>
            </div>
          </form>
        </main>
      )}
    </>
  );
}
