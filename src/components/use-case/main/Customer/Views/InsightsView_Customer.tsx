import StatsCard from '@/components/common/StatsCard'

const InsightsView_Customer = () => {
    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Insights</h1>
                    <p className="text-gray-500">Optimize your storage and costs</p>
                </div>
                {/* Placeholder for a potential button if needed in future, keeping layout consistent */}
                <div className="h-12"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard title="Average Occupancy Usage" value="82%" />
                <StatsCard title="Cost Savings Opportunity" value="SAR 1,200" />
                <StatsCard title="Forecasted Demand Increase" value="+15%" />
                <StatsCard title="Recommendation" value="3" />
            </div>

            {/* Content Section Placeholder - Design image ends at cards */}
            <div className="rounded-2xl border border-slate-200 shadow-sm bg-white p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
                <div className="bg-gray-50 p-4 rounded-full">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                    </svg>
                </div>
                <div className="max-w-md">
                    <h3 className="text-lg font-semibold text-gray-900">Detailed Insights Coming Soon</h3>
                    <p className="text-gray-500 mt-2">We are gathering more data to provide you with actionable recommendations and demand forecasting charts.</p>
                </div>
            </div>
        </div>
    )
}

export default InsightsView_Customer