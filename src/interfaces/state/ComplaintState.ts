import Complaint from "../Complaint"

interface ComplaintState{
    loading: boolean
    error: string | null
    complaint: Complaint | null
    complaints: Complaint[]
}

export default ComplaintState