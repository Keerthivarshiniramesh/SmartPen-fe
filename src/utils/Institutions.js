export const fetchAllStudentsData = async ({ BeURL, setAllStudents }) => {
    try {
        const res = await fetch(`${BeURL}/allStudents`, {
            credentials: 'include'
        })

        const data = await res.json()

        if (data.success) {
            setAllStudents(data.allStudents)
        } else {
            console.warn('Fetch Students - not successful:', data);
            // Don't alert if it's just "Please login" - user might be logging in
            if (!data.message?.includes('login')) {
                alert(data.message)
            }
        }
    }
    catch (err) {
        console.error("Error in fetch patients:", err?.message || err);
        // Only alert if it's not a network error during login
        if (err?.message && !err.message.includes('Failed to fetch')) {
            alert("Failed to fetch patients. Please try again.");
        }
    }
}

export const fetchAllNotifications = async ({ BeURL, setAllNotifications }) =>
{
    try {
        const res = await fetch(`${BeURL}/notifications`, {
            credentials: 'include'
        })

        const data = await res.json()

        if (data.success) {
            setAllNotifications(data.notifications)
        } else {
            console.warn('Fetch Students - not successful:', data);
            // Don't alert if it's just "Please login" - user might be logging in
            if (!data.message?.includes('login')) {
                alert(data.message)
            }
        }
    }
    catch (err) {
        console.error("Error in fetch patients:", err?.message || err);
        // Only alert if it's not a network error during login
        if (err?.message && !err.message.includes('Failed to fetch')) {
            alert("Failed to fetch patients. Please try again.");
        }
    }
}


export const fetchParticularStudentData=  async ({ BeURL, setStudent ,id}) => {
    try {
        const res = await fetch(`${BeURL}/fetch-studentData/${id}`, {
            credentials: 'include'
        })

        const data = await res.json()

        if (data.success) {
            setStudent(data.studentDatas)
        } else {
            console.warn('Fetch Student Data - not successful:', data);
            // Don't alert if it's just "Please login" - user might be logging in
            if (!data.message?.includes('login')) {
                alert(data.message)
            }
        }
    }
    catch (err) {
        console.error("Error in fetch patients:", err?.message || err);
        // Only alert if it's not a network error during login
        if (err?.message && !err.message.includes('Failed to fetch')) {
            alert("Failed to fetch patients. Please try again.");
        }
    }
}