import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import { baseUrl } from "../../configs/constants";
import AuthState from "../../interfaces/state/AuthState";
import AuthResponse from "../../interfaces/AuthResponse";
import { saveToken } from "../../utils/authentication";

export const loginClient = createAsyncThunk('client/login',async (national_id: string) => {
    try{
        const response: AuthResponse = await axios.post(`${baseUrl}/complaints/clients/login`, {
            national_id
        })

        saveToken(response.token)

        return {
            token: response.token,
            national_id: national_id
        }
    }catch(error){
        throw (error as AxiosError).response?.data
    }
})

const initialState: AuthState = {
    loading: false,
    error: null,
    token: null,
    national_id: null
}


const AuthSlice = createSlice({
    name: 'auth_slice',
    initialState,
    reducers: {
        logoutClient: (state) => {
            state.token = null
            state.national_id = null
            state.error = null
            state.loading = false
        }
    },
    extraReducers: (builder) => {
        builder.addCase(loginClient.pending, (state) => {
            state.loading = true
            state.error = null
        })

        builder.addCase(loginClient.rejected, (state, action) => {
            state.loading = false
            state.error = action.error.message as string
        })

        builder.addCase(loginClient.fulfilled, (state, action) => {
            state.loading = false
            state.error = null
            state.national_id = action.payload.national_id
            state.token = action.payload.token
        })
    }
})


export default AuthSlice.reducer;
export const {logoutClient} = AuthSlice.actions
