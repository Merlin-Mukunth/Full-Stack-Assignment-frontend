import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:8000/auth";

export const login = createAsyncThunk("auth/login", async (data, { rejectWithValue }) => {
    try {
        const res = await axios.post(`${API}/login`, data);
        console.log('res---', res)
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        return res.data;
    } catch (err) {
        console.log("err", err);
        return rejectWithValue({ error: err?.response?.data?.message });
    }
});

export const register = createAsyncThunk("auth/register", async (data, { rejectWithValue }) => {
    try {
        await axios.post(`${API}/register`, data);
    } catch (err) {
        console.log("err", err);
        return rejectWithValue({ error: err?.response?.data?.message });
    }
});

const authSlice = createSlice({
    name: "auth",
    initialState: {
        token: localStorage.getItem("token"),
        user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null, status: null
    },
    reducers: {
        logout: (state) => {
            state.token = null;
            localStorage.removeItem("token");
            localStorage.removeItem("user");
        },
        removeMessage: (state) => {
            state.message = "";
            state.status = "";
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.fulfilled, (state, action) => {
                state.token = action.payload.token;
                state.status = "success";
            })
            .addCase(login.rejected, (state, action) => {
                console.log("action", action);
                state.status = "failed";
                state.message = action?.payload?.error;
            })
            .addCase(register.rejected, (state, action) => {
                state.status = "failed";
                state.message = action?.payload?.error;
            });
    }
});

export const { logout, removeMessage } = authSlice.actions;
export default authSlice.reducer;
