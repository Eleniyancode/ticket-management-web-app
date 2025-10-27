import Search from "../pagesComponents/ticketManagementPage/Search";
import Navigation from "../pagesComponents/ticketManagementPage/Navigation";
import NewTicketForm from "../pagesComponents/ticketManagementPage/NewTicketForm";
import TicketList from "../pagesComponents/ticketManagementPage/TicketList";
import { useState } from "react";
// import { use } from "react";
// import { useEffect, useState } from "react";

export default function TicketManagementPage({ setUser }) {
  // const [user, setUser] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));
  const [tickets, setAllTickets] = useState([...user.tickets]);
  const [toggleCreateTicketForm, setToggelCreateFormTicket] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState({});

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("open");

  // CREATE
  const handleAddTicket = (e, title, description, status) => {
    e.preventDefault();

    const date = new Date(Date.now());

    const day = date.getDate();
    const month = date.getMonth() + 1; // months are 0-based
    const year = date.getFullYear();

    const formattedDate = `${day}/${month}/${year}`;
    const newTicket = {
      id: Date.now(),
      title,
      description,
      status,
      createdAt: formattedDate,
    };
    setAllTickets([...tickets, newTicket]);
    console.log(tickets);
  };

  // UPDATE
  const handleUpdateTicket = (e, id) => {
    e.preventDefault();

    const date = new Date(Date.now());

    const day = date.getDate();
    const month = date.getMonth() + 1; // months are 0-based
    const year = date.getFullYear();

    const formattedDate = `${day}/${month}/${year}`;
    const updatedData = {
      id: Date.now(),
      title,
      description,
      status,
      createdAt: formattedDate,
    };

    console.log(updatedData);

    setAllTickets(
      tickets.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  // DELETE
  const deleteTicket = (id) => {
    setAllTickets(tickets.filter((t) => t.id !== id));
    setIsUpdating(false);
  };

  return (
    <>
      <Navigation setUser={setUser} user={user} />
      <div className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <aside className="lg:col-span-1 flex flex-col gap-6">
          <Search
            toggleCreateTicketForm={toggleCreateTicketForm}
            onToggelForm={setToggelCreateFormTicket}
            isUpdating={isUpdating}
            setIsUpdating={setIsUpdating}
          />
          <TicketList
            allTickets={tickets}
            ticket={selectedTicket}
            onSelected={setSelectedTicket}
            isUpdating={isUpdating}
            setIsUpdating={setIsUpdating}
          />
        </aside>
        <main className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8">
          <NewTicketForm
            toggleCreateTicketForm={toggleCreateTicketForm}
            onToggelForm={setToggelCreateFormTicket}
            onCreateTicket={handleAddTicket}
            title={title}
            setTitle={setTitle}
            status={status}
            setStatus={setStatus}
            description={description}
            setDescription={setDescription}
            isUpdating={isUpdating}
            setIsUpdating={setIsUpdating}
            onUpdating={handleUpdateTicket}
            ticket={selectedTicket}
            onSelected={setSelectedTicket}
            onDelete={deleteTicket}
          />
        </main>
      </div>
    </>
  );
}

function CreateNewTicket() {
  return (
    <>
      {/* <!-- Create Form View (example, hidden by default) --> */}
      <form class="flex flex-col gap-6 h-full">
        <h2 class="text-[#111418] dark:text-white text-2xl font-bold">
          Create New Ticket
        </h2>
        <div>
          <label
            for="new-title"
            class="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
          >
            Title
          </label>
          <input
            type="text"
            name="new-title"
            id="new-title"
            class="form-input block w-full rounded-lg border-[#D0D7E0] dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
            required
          />
        </div>
        <div>
          <label
            for="new-description"
            class="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
          >
            Description
          </label>
          <textarea
            id="new-description"
            name="new-description"
            rows="6"
            class="form-textarea block w-full rounded-lg border-[#D0D7E0] dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
          ></textarea>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              for="new-priority"
              class="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
            >
              Priority
            </label>
            <select
              id="new-priority"
              name="new-priority"
              class="form-select block w-full rounded-lg border-[#D0D7E0] dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Urgent</option>
            </select>
          </div>
          <div>
            <label
              for="new-assignee"
              class="block text-sm font-medium text-[#4A4A4A] dark:text-gray-300 mb-2"
            >
              Assignee
            </label>
            <select
              id="new-assignee"
              name="new-assignee"
              class="form-select block w-full rounded-lg border-[#D0D7E0] dark:border-gray-600 bg-background-light dark:bg-gray-700 text-[#111418] dark:text-white focus:ring-primary focus:border-primary"
            >
              <option>John Doe</option>
              <option>Sarah Adams</option>
              <option>Mike Lee</option>
            </select>
          </div>
        </div>
        <div class="mt-auto pt-6 flex justify-end gap-4 border-t border-[#D0D7E0] dark:border-gray-700">
          <button
            type="button"
            class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-gray-600 text-[#111418] dark:text-white text-sm font-bold leading-normal tracking-[0.015em]"
          >
            <span class="truncate">Cancel</span>
          </button>
          <button
            type="submit"
            class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]"
          >
            <span class="truncate">Submit Ticket</span>
          </button>
        </div>
      </form>
    </>
  );
}
function ConfirmationModal() {
  return (
    <>
      <div
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        id="delete-modal"
      >
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-md p-8 m-4">
          <div class="text-center">
            <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
              <span class="material-symbols-outlined text-red-600 dark:text-red-400">
                warning
              </span>
            </div>
            <h3
              class="mt-5 text-xl font-bold text-[#111418] dark:text-white"
              id="modal-title"
            >
              Confirm Deletion
            </h3>
            <div class="mt-2">
              <p class="text-sm text-gray-500 dark:text-gray-400">
                Are you sure you want to delete this ticket? This action cannot
                be undone.
              </p>
            </div>
          </div>
          <div class="mt-8 grid grid-cols-2 gap-4">
            <button
              class="w-full inline-flex justify-center rounded-lg border border-transparent px-4 py-2 bg-gray-200 dark:bg-gray-600 text-base font-medium text-[#111418] dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              type="button"
            >
              Cancel
            </button>
            <button
              class="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              type="button"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function SuccessToastNotification() {
  return (
    <>
      <div
        class="fixed bottom-5 right-5 bg-[#7ED321] text-white py-3 px-6 rounded-lg shadow-lg flex items-center gap-4"
        id="toast"
      >
        <span class="material-symbols-outlined">check_circle</span>
        <p class="font-semibold">Ticket successfully created!</p>
      </div>
    </>
  );
}
