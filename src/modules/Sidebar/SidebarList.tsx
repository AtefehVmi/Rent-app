import orderListIcon from "public/icons/order.svg";
import company from "public/icons/company.svg";
import driver from "public/icons/driver.svg";
import tickets from "public/icons/ticket.svg";
import UserIcon from "public/icons/user.svg";
import DashboardIcon from "public/icons/home.svg";
import EmployeeIcon from "public/icons/employees.svg";

export default [
  { text: "Dashboard", key: "dashboard", href: "/", src: DashboardIcon },
  {
    text: "Order List",
    key: "orders",
    href: "/orders",
    src: orderListIcon,
  },
  {
    text: "Company List",
    key: "company",
    href: "/companys",
    src: company,
  },
  {
    text: "Driver List",
    key: "driver",
    href: "/drivers",
    src: driver,
  },
  {
    text: "User List",
    key: "user",
    href: "/users",
    src: UserIcon,
  },
  {
    text: "Employee List",
    key: "employee",
    href: "/employees",
    src: EmployeeIcon,
  },
  // {
  //   text: "Tickets",
  //   key: "tickets",
  //   href: "/tickets",
  //   src: tickets,
  // },
];
