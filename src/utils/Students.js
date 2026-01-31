export const fetchStudentsData = async ({ BeURL, setStudent }) => {
    try {
        const res = await fetch(`${BeURL}/fetch-student`, {
            credentials: 'include'
        })

        const data = await res.json()

        if (data.success) {
            setStudent(data.studentDatas)
        } else {
            console.warn('Fetch patients - not successful:', data);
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