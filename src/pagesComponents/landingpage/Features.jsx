export default function Features() {
  return (
    <>
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-background-dark">
        <div className="mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
              Features That Make a Difference
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Discover how TicketFlow can transform your customer support
              experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-gray-900/50 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl">
                  dashboard
                </span>
              </div> */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Intuitive Interface
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Effortlessly manage tickets with our clean and user-friendly
                design.
              </p>
            </div>
            <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-gray-900/50 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl ml-20">
                  autorenew
                </span>
              </div> */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Automated Workflows
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Save time and reduce manual effort with customizable automation
                rules.
              </p>
            </div>
            <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-gray-900/50 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl">
                  monitoring
                </span>
              </div> */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Real-time Analytics
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Gain valuable insights into your support performance with our
                powerful analytics dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
