"use client";

import StatsCard from "@/components/common/StatsCard";

const InsightsView_Business = () => {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 leading-tight">
                    Insights
                </h1>
                <p className="text-slate-500 mt-1">
                    Optimize occupancy and revenue
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard title="Occupancy Rate" value="78%" />
                <StatsCard title="Revenue Growth (MoM)" value="+12%" />
                <StatsCard title="High-Demand Storage Type" value="Cold" />
                <StatsCard title="Recommended Price Adjustment" value="+8%" />
            </div>
        </div>
    );
};

export default InsightsView_Business;