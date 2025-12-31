import { createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import axios, { AxiosError } from 'axios';
import { baseUrl } from "../../configs/constants";
import ComplaintState from "../../interfaces/state/ComplaintState";
import ApiError from "../../interfaces/ApiError";

const initialState: ComplaintState = {
    loading: false,
    error: null,
    complaint: null,
    complaints: [],
  };

export const createComplaint = createAsyncThunk('complaints/createComplaint', async (data: FormData) => {
    try {
      const response = await axios.post(`${baseUrl}/complaints`, data);
      
      return response.data;
    } catch (error) {
      throw ApiError.from(error as AxiosError);
    }
});

export const getAllClientComplaints = createAsyncThunk('complaints/getAllComplaints', async (national_id: string) => {
    try {
      const response = await axios.get(`${baseUrl}/complaints/client/${national_id}`);

      return response.data;
    } catch (error) {
      throw ApiError.from(error as AxiosError);
    }
})


  const ComplaintReducer = createSlice({
    name: "ComplaintReducer",
    initialState,
    reducers: {
      setCurrentComplaint: (state, action) => {
        state.complaint = action.payload
      }
    }, 
    extraReducers: (builder) => {
      builder.addCase(getAllClientComplaints.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(getAllClientComplaints.fulfilled, (state,action) => {
        state.loading = false;
        state.error = '';
        state.complaints = action.payload
      });
      builder.addCase(getAllClientComplaints.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? '';
      });

      // Extra reducers for postComplaint
      builder.addCase(createComplaint.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(createComplaint.fulfilled, (state) => {
        state.loading = false;
        state.error = '';
      });
      builder.addCase(createComplaint.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? '';
      });
    }
  });
  
export default ComplaintReducer.reducer;
export const {setCurrentComplaint} = ComplaintReducer.actions