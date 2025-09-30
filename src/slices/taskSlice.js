import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:8000";

const authHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
});

export const fetchTasks = createAsyncThunk("fetchTask", async () => {
  const res = await axios.get(API+"/tasks", authHeader());
  return res.data;
});

export const addTask = createAsyncThunk("createTask", async (title) => {
  const res = await axios.post(API+"/tasks", title, authHeader());
  return res.data;
});

export const updateTask = createAsyncThunk("updateTask", async (task) => {
  const res = await axios.put(`${API}/tasks/${task._id}`, task, authHeader());
  return res.data;
});

export const deleteTask = createAsyncThunk("deleteTask", async (id) => {
  await axios.delete(`${API}/tasks/${id}`, authHeader());
  return id;
});

const taskSlice = createSlice({
  name: "tasks",
  initialState: [],
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (_, action) => action.payload)
      .addCase(addTask.fulfilled, (state, action) => { state.push(action.payload); })
      .addCase(updateTask.fulfilled, (state, action) => {
        return state.map(t => t._id === action.payload._id ? action.payload : t);
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        return state.filter(t => t._id !== action.payload);
      });
  }
});

export default taskSlice.reducer;
