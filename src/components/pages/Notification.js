import { useContext, useEffect, useState } from "react"
import { NotificationModal } from "./NotificationModel"
import { NotificationTable } from "./NotificationTable"
import { fetchAllNotifications } from "../../utils/Institutions"
import { DContext } from "../../context/Datacontext"

export const NotificationPage = () => {
    const { BeURL } = useContext(DContext)
    const [notifications, setAllNotifications] = useState([])
    const [selected, setSelected] = useState(null)

    useEffect(() => {
        if (!BeURL) return

        const fetchNotifications = async () => {
            await fetchAllNotifications({ BeURL, setAllNotifications })
        }
        fetchNotifications()

    }, [BeURL])


    console.log("All notifications:", notifications)

    return (
        <>
            <NotificationTable
                notifications={notifications}
                onSelect={setSelected}
            />

            <NotificationModal
                notification={selected}
                onClose={() => setSelected(null)}
            />
        </>
    )
}
