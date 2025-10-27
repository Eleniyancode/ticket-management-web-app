export default function Search({ onToggelForm, setIsUpdating }) {
  function toggelCreateForm() {
    onToggelForm(true);
    setIsUpdating(false);
  }

  return (
    <>
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-[#111418] dark:text-white text-2xl font-bold">
          All Tickets
        </h1>
        <button
          onClick={toggelCreateForm}
          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#4A90E2] text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2"
        >
          <span className="material-symbols-outlined">+</span>
          <span className="truncate">Create New Ticket</span>
        </button>
      </div>
      <div className="flex flex-col gap-4">
        <label className="flex flex-col min-w-40 h-12 w-full border-[#4A90E2] border-2 rounded">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-0 border-none bg-white dark:bg-gray-800 focus:border-none h-full placeholder:text-gray-500 px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
              placeholder="Search by title or ID..."
            />
          </div>
        </label>
        <div className="flex gap-3 overflow-x-auto pb-2">
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 pl-4 pr-2 border border-[#D0D7E0] dark:border-gray-700">
            <p className="text-[#111418] dark:text-white text-sm font-medium leading-normal">
              Status: All
            </p>
          </button>
        </div>
      </div>
    </>
  );
}
