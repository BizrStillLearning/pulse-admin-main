// src/components/admin/StatCardAnalytics.tsx

import { LineChart, Line, ResponsiveContainer } from "recharts";

interface StatCardAnalyticsProps {
    title: string;
    value: string;
    change: string;
    changeType: "increase" | "decrease";
    icon: React.ElementType;
    color?: string;
    chartData: { value: number }[];
}

export function StatCardAnalytics({
                                      title,
                                      value,
                                      change,
                                      changeType,
                                      icon: Icon,
                                      color = "blue",
                                      chartData,
                                  }: StatCardAnalyticsProps) {
    const changeColor = changeType === "increase" ? "text-green-500" : "text-red-500";
    const arrow = changeType === "increase" ? "▲" : "▼";

    return (
        <div className="bg-white dark:bg-muted border border-border rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-md bg-${color}-100 text-${color}-600`}>
                    <Icon className="w-5 h-5" />
                </div>
                <div className={`text-xs font-medium ${changeColor}`}>
                    {arrow} {change}
                </div>
            </div>
            <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
            <p className="text-xl font-bold text-foreground">{value}</p>
            <div className="h-14 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
