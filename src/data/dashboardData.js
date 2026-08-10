import {
  FaDollarSign,
  FaUsers,
  FaProjectDiagram,
  FaTasks,
} from "react-icons/fa";

export const summaryCards = [
  {
    title: "Total Revenue",
    value: "$84,250",
    percentage: "12.5%",
    isIncrease: true,
    icon: FaDollarSign,
  },
  {
    title: "Total Users",
    value: "24,580",
    percentage: "8.2%",
    isIncrease: true,
    icon: FaUsers,
  },
  {
    title: "Active Projects",
    value: "148",
    percentage: "5.4%",
    isIncrease: true,
    icon: FaProjectDiagram,
  },
  {
    title: "Pending Tasks",
    value: "36",
    percentage: "3.1%",
    isIncrease: false,
    icon: FaTasks,
  },
];