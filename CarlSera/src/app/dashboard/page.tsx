import DashboardIndex from "@/components/dashboard/index";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "Dashboard - Sera Capital",
};

const Dashboard = () => {
  return (
    <Wrapper>
      <DashboardIndex />
    </Wrapper>
  );
};

export default Dashboard;
