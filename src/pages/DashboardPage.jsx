import Dashbord from "../pagesComponents/dashboardpage/Dashbord";
import Navigation from "../pagesComponents/dashboardpage/Navigation";
export default function DashboardPage({ user, setUser }) {
  return (
    <>
      <Navigation user={user} setUser={setUser} />
      <Dashbord user={user} />
    </>
  );
}
