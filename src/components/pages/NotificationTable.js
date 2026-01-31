export const NotificationTable = ({ notifications, onSelect }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-teal-50 to-sky-100 px-4 md:px-10 py-6">

            {/* Glass Container */}
            <div className="
        mx-auto max-w-6xl
        rounded-3xl
        bg-white/50
        backdrop-blur-xl
        shadow-[0_20px_50px_rgba(0,0,0,0.12)]
        ring-1 ring-white/40
        p-6 md:p-8
      ">

                {/* Header */}
                <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-slate-800">
                        Notifications
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        View and monitor student alerts
                    </p>
                </div>

                {/* Glass Table */}
                <div className="
          overflow-hidden
          rounded-2xl
          bg-white/50
          backdrop-blur-lg
          shadow-[0_15px_40px_rgba(0,0,0,0.08)]
        ">
                    <table className="min-w-full border-collapse">
                        <thead className="bg-white/60 backdrop-blur">
                            <tr className="text-sm text-slate-600">
                                <th className="px-6 py-4 font-medium text-left">Student</th>
                                <th className="px-6 py-4 font-medium text-left">Status</th>
                                <th className="px-6 py-4 font-medium text-left">Time</th>
                                <th className="px-6 py-4 font-medium text-center">View</th>
                            </tr>
                        </thead>

                        <tbody>
                            {notifications.length > 0 ? (
                                notifications.map((noti) => (
                                    <tr
                                        key={noti._id}
                                        onClick={() => onSelect(noti)}
                                        className="
                      border-t border-white/40
                      hover:bg-white/40
                      transition
                      cursor-pointer
                    "
                                    >
                                        <td className="px-6 py-4 font-medium text-slate-800 capitalize">
                                            {noti.user.name}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="
                        rounded-full
                        bg-orange-500/15
                        px-3 py-1
                        text-xs font-semibold
                        text-orange-700
                      ">
                                                {noti.status}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 text-slate-500 text-sm">
                                            {new Date(noti.notifiedAt).toLocaleString()}
                                        </td>

                                        <td className="px-6 py-4 text-center">
                                            <span className="text-teal-600 font-medium">
                                                View
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-10 text-center text-slate-500">
                                        No notifications found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    )
}
