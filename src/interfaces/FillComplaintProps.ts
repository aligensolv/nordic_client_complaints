import ComplaintLocation from "./ComplaintLocation"

interface FillComplaintProps{
    type: string
    other_type_description: string
    phone_number: string
    plate_number: string | null
    location: ComplaintLocation
    image: any
}

export default FillComplaintProps