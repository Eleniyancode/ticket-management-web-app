import Login from "../pagesComponents/authenticationPage/Login";
import Header from "../pagesComponents/landingpage/Header";
import Footer from "../utils/Footer";
import GetStarted from "../pagesComponents/authenticationPage/GetStarted";
import ToastNotification from "../pagesComponents/authenticationPage/TaostNotification";

export default function AuthenticationPage({ user, setUser }) {
  return (
    <>
      <Header />
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
        <Login user={user} setUser={setUser} />
        {/* <GetStarted /> */}
        {/* <ToastNotification /> */}
      </div>
      <Footer />
    </>
  );
}
