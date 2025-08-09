import orderListIcon from "public/icons/order-list.svg";
import company from "public/icons/company.svg";
import driver from "public/icons/user.svg";
import tickets from "public/icons/ticket.svg";
import UserIcon from "public/icons/user-filled.svg";
import DashboardIcon from "public/icons/dashboard.svg";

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
    text: "Tickets",
    key: "tickets",
    href: "/tickets",
    src: tickets,
  },
  {
    text: "User List",
    key: "user",
    href: "/users",
    src: UserIcon,
  },
];
