import { createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import axios, { AxiosError } from 'axios';
import { baseUrl } from "../../configs/constants";
import ApiError from "../../interfaces/ApiError";
import ComplaintQrcodeState from "../../interfaces/state/ComplaintQrcodeState";

const initialState: ComplaintQrcodeState = {
    loading: false,
    error: null,
    status_code: null,
    complaint_qrcode: null,
  };



export const getComplaintQrcode = createAsyncThunk('complaints/getComplaintQrcode', async (id: string) => {
  try {
    const response = await axios.get(`${baseUrl}/complaints/qrcodes/${id}`);
    
    return response.data;
  } catch (error) {
    throw ApiError.from(error as AxiosError);
  }
})

  const ComplaintQrcodeReducer = createSlice({
    name: "ComplaintQrcodeReducer",
    initialState,
    reducers: {}, 
    extraReducers: (builder) => {


      builder.addCase(getComplaintQrcode.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(getComplaintQrcode.fulfilled, (state,action) => {
        state.loading = false;
        state.error = null;
        
        state.complaint_qrcode = action.payload
      });
      builder.addCase(getComplaintQrcode.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? '';
      });
    }
  });
  
export default ComplaintQrcodeReducer.reducer;
