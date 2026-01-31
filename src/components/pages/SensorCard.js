export const SensorCard = ({ icon: Icon, label, value, unit, color }) => {
    const colors = {
        blue: {
            border: "border-blue-500",
            bg: "from-blue-50 to-blue-100",
            iconBg: "bg-blue-500",
            text: "text-blue-600"
        },
        purple: {
            border: "border-purple-500",
            bg: "from-purple-50 to-purple-100",
            iconBg: "bg-purple-500",
            text: "text-purple-600"
        },
        green: {
            border: "border-green-500",
            bg: "from-green-50 to-green-100",
            iconBg: "bg-green-500",
            text: "text-green-600"
        },
        orange: {
            border: "border-orange-500",
            bg: "from-orange-50 to-orange-100",
            iconBg: "bg-orange-500",
            text: "text-orange-600"
        }
    }

    return (
        <div
            className={`
        relative overflow-hidden rounded-2xl border-l-4 ${colors[color].border}
        bg-gradient-to-br ${colors[color].bg}
        p-6 shadow-md transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl
      `}
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium tracking-wide text-gray-500">
                        {label}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-gray-900">
                        {value}
                        <span className="ml-1 text-base font-medium text-gray-400">
                            {unit}
                        </span>
                    </p>
                </div>

                <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl ${colors[color].iconBg} shadow-lg`}
                >
                    <Icon className="h-7 w-7 text-white" />
                </div>
            </div>
        </div>
    )
}
