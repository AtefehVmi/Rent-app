import Navbar from "@/modules/Navbar/Navbar";
import Sidebar from "@/modules/Sidebar/Sidebar";

const DashboardLayout: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div className="flex w-full h-screen">
      <Sidebar />
      <div className="grow flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 overflow-auto scrollbar-hide p-5.5">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
