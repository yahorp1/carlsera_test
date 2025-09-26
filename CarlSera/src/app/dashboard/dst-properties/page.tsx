import DSTProperties from "@/components/dashboard/dst-properties";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "DST Properties - Sera Capital",
};

const DSTPropertiesPage = () => {
  return (
    <Wrapper>
      <DSTProperties />
    </Wrapper>
  );
};

export default DSTPropertiesPage;
