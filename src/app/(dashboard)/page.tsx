import ActiveOrdersTable from "@/modules/Dashboard/ActiveOrdersTable";
import OnlineDriversMap from "@/modules/Dashboard/OnlineDriversMap";
import StatCard from "@/modules/Dashboard/StatCard";

const CHART_DATA = [
  {
    month: "Page A",
    usage: 2400,
  },
  {
    month: "Page B",
    usage: 1398,
  },
  {
    month: "Page C",
    usage: 3800,
  },
  {
    month: "Page D",
    usage: 3908,
  },
  {
    month: "Page E",
    usage: 4800,
  },
  {
    month: "Page F",
    usage: 3800,
  },
  {
    month: "Page G",
    usage: 4300,
  },
];

const HomePage = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Current Active Trips"
          count={23}
          percent={-21}
          chartData={CHART_DATA}
        />
        <StatCard
          title="Current Active Drivers"
          count={23}
          percent={21}
          chartData={CHART_DATA}
        />
        <StatCard
          title="Current Active Users"
          count={23}
          percent={0}
          chartData={CHART_DATA}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
        <OnlineDriversMap />

        <ActiveOrdersTable />
      </div>
    </div>
  );
};
export default HomePage;
