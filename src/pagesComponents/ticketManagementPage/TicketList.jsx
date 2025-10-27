export default function TicketList({ allTickets, onSelected, setIsUpdating }) {
  return (
    <>
      <div className="flex flex-col gap-4 overflow-y-auto pr-2">
        {allTickets.length === 0 ? (
          // <!-- Empty State -->
          <div class="text-center py-16 px-6 border-2 border-dashed border-[#D0D7E0] dark:border-gray-700 rounded-lg">
            <span class="material-symbols-outlined text-6xl text-gray-400">
              upcoming
            </span>
            <h3 class="mt-2 text-lg font-medium text-[#111418] dark:text-white">
              No tickets found
            </h3>
            <p class="mt-1 text-sm text-gray-500">
              Get started by creating a new ticket.
            </p>
            <div class="mt-6">
              <button class="flex items-center justify-center mx-auto min-w-[84px] max-w-[480px] cursor-pointer overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2">
                <span class="material-symbols-outlined">add</span>
                <span class="truncate">Create New Ticket</span>
              </button>
            </div>
          </div>
        ) : (
          allTickets.map((t) => {
            return (
              <Ticket
                t={t}
                key={t.id}
                onSelected={onSelected}
                setIsUpdating={setIsUpdating}
              />
            );
          })
        )}
      </div>
    </>
  );
}

function Ticket({ t, onSelected, setIsUpdating }) {
  function handleSelected(t) {
    setIsUpdating(true);
    onSelected({ ...t });
  }
  return (
    <div
      onClick={() => handleSelected(t)}
      className={`flex flex-col gap-2 rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm border-l-4 ${
        t?.status === "open" ? "border-[#4A90E2]" : ""
      }
                  ${t?.status === "closed" ? "border-[#7ED321]" : ""}
                  ${t?.status === "inprogress" ? "border-[#F5A623]" : ""}`}
    >
      <div className="flex justify-between items-start">
        <p className="text-[#111418] dark:text-white text-base font-bold leading-tight">
          Ticket #{`${t?.id}`}: {t.title}
        </p>
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJmLlgcP21zNky4USrlUaWY_Yv8R_FVOqjYxCFinpax57eVkFr7RmcLlQT9S9DLvl3EY3wqD-NDP9Npax_3gd5uNb-3mRu4bfq00_M5yYrdVzFwJs1Y2ixS08sG_6kzxqxtD-O7y1X-S5wxitMgcnECLurckjJBnB1Wpe6c9WQwa93ZGehi6Symnxj1SQ8yO1IKfn9Rh5k-6ZrhdjJT4E8yVth19_2RzRtMLuyvMEUrjBXE-vOYbNtiQaPSd95es_CiPTFCywtFmo')]"
          data-alt={`${t?.fullName} avatar`}
        ></div>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full
                  ${t?.status === "open" ? "bg-[#4A90E2]" : ""}
                  ${t?.status === "closed" ? "bg-[#7ED321]" : ""}
                  ${
                    t?.status === "inprogress" ? "bg-[#F5A623]" : ""
                  }  text-white`}
        >
          {t?.status}
        </span>
      </div>
      <p className="text-gray-400 text-xs mt-2">
        Description: {t?.description}
      </p>
      <p className="text-gray-400 text-xs mt-2">Created: {t?.createdAt}</p>
    </div>
  );
}
