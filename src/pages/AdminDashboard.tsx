import { Users, DollarSign, CheckCircle, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/admin/StatCard";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

// Scale-in cards
const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Users",
      value: "2,847",
      change: "+12.5%",
      changeType: "increase" as const,
      icon: Users,
      color: "blue" as const,
    },
    {
      title: "Revenue",
      value: "$48,932",
      change: "+8.2%",
      changeType: "increase" as const,
      icon: DollarSign,
      color: "green" as const,
    },
    {
      title: "Completed Tasks",
      value: "1,247",
      change: "+23.1%",
      changeType: "increase" as const,
      icon: CheckCircle,
      color: "purple" as const,
    },
    {
      title: "Growth Rate",
      value: "94.3%",
      change: "-2.4%",
      changeType: "decrease" as const,
      icon: TrendingUp,
      color: "orange" as const,
    },
  ];

  const activity = [
    { action: "New user registered", time: "2 minutes ago", type: "user" },
    { action: "Payment received", time: "5 minutes ago", type: "payment" },
    { action: "Task completed", time: "12 minutes ago", type: "task" },
    { action: "System backup completed", time: "1 hour ago", type: "system" },
  ];

  const actions = [
    { title: "Add User", icon: Users, color: "bg-primary" },
    { title: "View Reports", icon: TrendingUp, color: "bg-success" },
    { title: "Settings", icon: CheckCircle, color: "bg-accent" },
    { title: "Analytics", icon: DollarSign, color: "bg-warning" },
  ];

  const chartData = [
    { month: "Jan", users: 1200, revenue: 4200 },
    { month: "Feb", users: 1500, revenue: 4600 },
    { month: "Mar", users: 1700, revenue: 5000 },
    { month: "Apr", users: 1400, revenue: 4800 },
    { month: "May", users: 1800, revenue: 5300 },
    { month: "Jun", users: 2000, revenue: 5800 },
  ];

  return (
      <div className="container mx-auto px-4 py-8">
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 transition duration-300"
        >
          <motion.div variants={fadeUp}>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, Admin! 👋
            </h1>
            <p className="text-muted-foreground">
              Here's the latest updates on your business.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat) => (
                <motion.div
                    key={stat.title}
                    variants={scaleIn}
                    whileHover={{
                      scale: 1.06,
                      transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] },
                    }}
                >
                  <StatCard {...stat} />
                </motion.div>
            ))}
          </motion.div>

          {/* Overview Section */}
          <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* Recent Activity */}
            <motion.div
                variants={slideLeft}
                className="bg-card rounded-xl p-6 border border-border shadow-sm"
            >
              <h3 className="text-lg font-semibold mb-4 text-foreground">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {activity.map((item, index) => (
                    <motion.div
                        key={index}
                        whileHover={{
                          scale: 1.02,
                          transition: { duration: 0.3, ease: "easeOut" },
                        }}
                        className="flex items-center gap-3 p-3 hover:bg-muted/50 rounded-lg transition-colors"
                    >
                      <div
                          className={`w-2 h-2 rounded-full ${
                              item.type === "user"
                                  ? "bg-primary"
                                  : item.type === "payment"
                                      ? "bg-success"
                                      : item.type === "task"
                                          ? "bg-accent"
                                          : "bg-warning"
                          }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">
                          {item.action}
                        </p>
                        <p className="text-xs text-muted-foreground">{item.time}</p>
                      </div>
                    </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
                variants={slideRight}
                className="bg-card rounded-xl p-6 border border-border shadow-sm"
            >
              <h3 className="text-lg font-semibold mb-4 text-foreground">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {actions.map((action, index) => (
                    <motion.button
                        key={index}
                        whileHover={{
                          scale: 1.07,
                          transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] },
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className={`p-2 rounded-lg ${action.color} text-white`}>
                        <action.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-foreground">
                    {action.title}
                  </span>
                    </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Chart Section */}
          <motion.div
              variants={fadeUp}
              viewport={{ once: true, amount: 0.3 }}
              className="bg-card rounded-xl p-6 border border-border shadow-sm"
          >
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Analytics Overview
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                      type="monotone"
                      dataKey="users"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      isAnimationActive
                      animationDuration={1000}
                      animationEasing="ease-out"
                  />
                  <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#10b981"
                      strokeWidth={2}
                      isAnimationActive
                      animationDuration={1000}
                      animationEasing="ease-out"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </motion.div>
      </div>
  );
}
