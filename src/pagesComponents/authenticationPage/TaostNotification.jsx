export default function ToastNotification() {
  return (
    <>
      <div className="absolute bottom-5 right-5 flex items-center gap-4 bg-green-500 text-white p-4 rounded-lg shadow-lg">
        <span className="material-symbols-outlined">task_alt</span>
        <p className="font-medium">
          Signup successful! Welcome to TicketMaster.
        </p>
      </div>
    </>
  );
}
