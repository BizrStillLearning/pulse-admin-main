"use client";

import { useState } from "react";
import { Users, DollarSign, CheckCircle, TrendingUp, ChevronDown, Calendar, Download,} from "lucide-react";
import { StatCardAnalytics } from "@/components/admin/StatCardAnalytics";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell,} from "recharts";
import { motion, Variants } from "framer-motion";

const materialEase = [0.4, 0, 0.2, 1] as const;

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: (custom: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: materialEase as unknown as any,
            delay: custom * 0.15,
        },
    }),
};

const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: (custom: number = 0) => ({
        opacity: 1,
        transition: {
            duration: 0.6,
            ease: materialEase as unknown as any,
            delay: custom * 0.15,
        },
    }),
};

const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: (custom: number = 0) => ({
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: materialEase as unknown as any,
            delay: custom * 0.1,
        },
    }),
};

interface Stat {
    title: string;
    value: string;
    change: string;
    changeType: "increase" | "decrease";
    icon: React.ElementType;
    color: string;
    chartData: { value: number }[];
}

interface ChartData {
    name: string;
    users: number;
    revenue: number;
}

interface CountryData {
    country: string;
    users: number;
    revenue: number;
}

export default function Analytics() {
    const [selectedPeriod, setSelectedPeriod] = useState<string>("Last 7 Days");
    const [showPeriodDropdown, setShowPeriodDropdown] = useState<boolean>(false);

    const stats: Stat[] = [
        {
            title: "Total Users",
            value: "2,847",
            change: "+12.5%",
            changeType: "increase",
            icon: Users,
            color: "blue",
            chartData: [
                { value: 200 },
                { value: 400 },
                { value: 600 },
                { value: 800 },
                { value: 1000 },
                { value: 1200 },
            ],
        },
        {
            title: "Revenue",
            value: "$48,932",
            change: "+8.2%",
            changeType: "increase",
            icon: DollarSign,
            color: "green",
            chartData: [
                { value: 2500 },
                { value: 3000 },
                { value: 3700 },
                { value: 4200 },
                { value: 4800 },
                { value: 4900 },
            ],
        },
        {
            title: "Completed Tasks",
            value: "1,247",
            change: "+23.1%",
            changeType: "increase",
            icon: CheckCircle,
            color: "purple",
            chartData: [
                { value: 500 },
                { value: 600 },
                { value: 700 },
                { value: 800 },
                { value: 900 },
                { value: 1000 },
            ],
        },
        {
            title: "Growth Rate",
            value: "94.3%",
            change: "-2.4%",
            changeType: "decrease",
            icon: TrendingUp,
            color: "orange",
            chartData: [
                { value: 90 },
                { value: 92 },
                { value: 95 },
                { value: 93 },
                { value: 94 },
                { value: 91 },
            ],
        },
    ];

    const chartData: ChartData[] = [
        { name: "Jan", users: 400, revenue: 2400 },
        { name: "Feb", users: 600, revenue: 3200 },
        { name: "Mar", users: 800, revenue: 4400 },
        { name: "Apr", users: 700, revenue: 4100 },
        { name: "May", users: 900, revenue: 4800 },
        { name: "Jun", users: 1100, revenue: 5100 },
    ];

    const countryData: CountryData[] = [
        { country: "USA", users: 1200, revenue: 15000 },
        { country: "UK", users: 800, revenue: 9000 },
        { country: "Germany", users: 600, revenue: 7500 },
        { country: "Japan", users: 500, revenue: 6800 },
        { country: "India", users: 700, revenue: 7200 },
    ];

    const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"];

    const timePeriods = [
        "Today",
        "Yesterday",
        "Last 7 Days",
        "Last 30 Days",
        "This Month",
        "Last Month",
    ];

    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="container mx-auto px-3 sm:px-4 py-6 sm:py-8"
        >
            <div className="space-y-6 sm:space-y-8">
                {/* Header Section */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-6 sm:mb-8"
                >
                    <div className="flex-1">
                        <h1 className="text-foreground text-xl sm:text-2xl font-bold flex items-center gap-2 md:text-3xl">
                            Analytics Dashboard
                        </h1>
                        <p className="mt-1 sm:mt-2 text-sm text-muted-foreground">
                            Here's what's happening with your business today. Track performance
                            and monitor key metrics.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                        {/* Date Selector Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setShowPeriodDropdown(!showPeriodDropdown)}
                                className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-transparent border border-gray-300 rounded-lg text-sm font-medium dark:text-white hover:bg-gray-50 w-full justify-between"
                            >
                                <div className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    <span>{selectedPeriod}</span>
                                </div>
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform ${
                                        showPeriodDropdown ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {showPeriodDropdown && (
                                <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg py-1">
                                    {timePeriods.map((period) => (
                                        <button
                                            key={period}
                                            onClick={() => {
                                                setSelectedPeriod(period);
                                                setShowPeriodDropdown(false);
                                            }}
                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                                                selectedPeriod === period
                                                    ? "bg-blue-50 text-blue-600"
                                                    : "text-gray-700"
                                            }`}
                                        >
                                            {period}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Export Button */}
                        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 border border-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 whitespace-nowrap">
                            <Download className="w-4 h-4" />
                            Export
                        </button>
                    </div>
                </motion.div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.title}
                            custom={index}
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            className="w-full"
                        >
                            <StatCardAnalytics {...stat} />
                        </motion.div>
                    ))}
                </div>

                {/* Chart Section */}
                <motion.div
                    className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6"
                    variants={fadeIn}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Line Chart */}
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="bg-white dark:bg-transparent rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm"
                    >
                        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                            User Growth
                        </h3>
                        <div className="h-64 sm:h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                                    <XAxis dataKey="name" stroke="#6b7280" />
                                    <YAxis stroke="#6b7280" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "white",
                                            borderRadius: "8px",
                                            boxShadow:
                                                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                                        }}
                                    />
                                    <Legend />
                                    <Line
                                        type="monotone"
                                        dataKey="users"
                                        stroke="#3b82f6"
                                        strokeWidth={2}
                                        dot={{ r: 4 }}
                                        activeDot={{ r: 6 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Bar Chart */}
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="bg-white dark:bg-transparent rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm"
                    >
                        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                            Monthly Revenue
                        </h3>
                        <div className="h-64 sm:h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                                    <XAxis dataKey="name" stroke="#6b7280" />
                                    <YAxis stroke="#6b7280" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "white",
                                            borderRadius: "8px",
                                            boxShadow:
                                                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                                        }}
                                    />
                                    <Legend />
                                    <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Users & Revenue by Country */}
                <motion.div
                    className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6"
                    variants={fadeIn}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Users by Country */}
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="bg-white dark:bg-transparent rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm"
                    >
                        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                            Users by Country
                        </h3>
                        <div className="h-64 sm:h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={countryData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                                    <XAxis dataKey="country" stroke="#6b7280" />
                                    <YAxis stroke="#6b7280" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "white",
                                            borderRadius: "8px",
                                            boxShadow:
                                                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                                        }}
                                    />
                                    <Legend />
                                    <Bar dataKey="users" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Revenue by Country */}
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="bg-white dark:bg-transparent rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm"
                    >
                        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                            Revenue by Country
                        </h3>
                        <div className="h-64 sm:h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={countryData}
                                        dataKey="revenue"
                                        nameKey="country"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={80}
                                        innerRadius={60}
                                        label
                                        labelLine={false}
                                    >
                                        {countryData.map((_, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={COLORS[index % COLORS.length]}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "white",
                                            borderRadius: "8px",
                                            boxShadow:
                                                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                                        }}
                                    />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
}
