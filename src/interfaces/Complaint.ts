import ParkingLocation from "./ParkingLocation"

interface Complaint {
    _id: string
    type: string
    plate_number: string | null
    phone_number: string
    categories: string[]
    created_at: string
    status: string
    location: ParkingLocation
}

export default Complaint