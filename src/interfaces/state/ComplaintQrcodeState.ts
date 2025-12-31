import ApiInterface from "../ApiInterface"
import ComplaintQrcode from "../ComplaintQrcode"

interface ComplaintQrcodeState extends ApiInterface{
    complaint_qrcode: ComplaintQrcode
}

export default ComplaintQrcodeState