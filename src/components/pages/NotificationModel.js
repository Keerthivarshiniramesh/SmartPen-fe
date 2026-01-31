import { XMarkIcon } from "@heroicons/react/24/outline"

export const NotificationModal = ({ notification, onClose }) => {
    if (!notification) return null

    return (
        <div className="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-black/30
      backdrop-blur-sm
    ">
            <div className="
        w-full max-w-md
        rounded-3xl
        bg-white/60
        backdrop-blur-xl
        shadow-[0_25px_60px_rgba(0,0,0,0.2)]
        ring-1 ring-white/40
        p-6
        animate-fadeIn
      ">

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-slate-800">
                        Notification
                    </h2>
                    <XMarkIcon
                        className="h-6 w-6 cursor-pointer text-slate-500 hover:text-slate-800 transition"
                        onClick={onClose}
                    />
                </div>

                {/* Body */}
                <div className="space-y-4 text-sm text-slate-700">
                    <div>
                        <p className="text-xs text-slate-500">Student</p>
                        <p className="font-medium text-slate-800">
                            {notification.user.name}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Email</p>
                        <p className="font-medium text-slate-800">
                            {notification.user.email}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Status</p>
                        <span className="
              inline-block mt-1
              rounded-full
              bg-orange-500/15
              px-3 py-1
              text-xs font-semibold
              text-orange-700
            ">
                            {notification.status}
                        </span>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Time</p>
                        <p className="text-slate-600">
                            {new Date(notification.notifiedAt).toLocaleString()}
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-6 text-right">
                    <button
                        onClick={onClose}
                        className="
              rounded-xl
              bg-teal-500/80
              px-5 py-2
              text-sm font-semibold
              text-white
              hover:bg-teal-600
              transition
            "
                    >
                        Close
                    </button>
                </div>

            </div>
        </div>
    )
}
