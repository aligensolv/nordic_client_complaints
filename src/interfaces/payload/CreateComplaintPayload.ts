import ParkingLocation from "../ParkingLocation"

interface CreateComplaintPayload {
    type: string
    description: string
    email: string
    country: string
    plate_number: string
    phone_number: string
    national_id: string
    location: ParkingLocation
}

export default CreateComplaintPayload