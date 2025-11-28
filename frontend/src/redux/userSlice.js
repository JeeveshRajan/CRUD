import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axiosConfig";

export const fetchUsers = createAsyncThunk(
  "users/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/users");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const createUser = createAsyncThunk(
  "users/create",
  async (payload, { rejectWithValue }) => {
    try {
      // For simplicity we call backend signup endpoint to create users; in real apps separate admin create endpoint
      const res = await api.post("/auth/signup", payload);
      return res.data.user;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const updateUser = createAsyncThunk(
  "users/update",
  async ({ id, name, email }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/users/${id}`, { name, email });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const deleteUser = createAsyncThunk(
  "users/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/users/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const userSlice = createSlice({
  name: "users",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (s) => {
        s.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (s, a) => {
        s.loading = false;
        s.list = a.payload;
      })
      .addCase(fetchUsers.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })

      .addCase(createUser.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(createUser.fulfilled, (s, a) => {
        s.loading = false;
        s.error = null;
        s.list.unshift(a.payload);
      })
      .addCase(createUser.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(updateUser.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(updateUser.fulfilled, (s, a) => {
        s.loading = false;
        s.error = null;
        s.list = s.list.map((u) => (u.id === a.payload.id ? a.payload : u));
      })
      .addCase(updateUser.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(deleteUser.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(deleteUser.fulfilled, (s, a) => {
        s.loading = false;
        s.error = null;
        s.list = s.list.filter((u) => u.id !== a.payload);
      })
      .addCase(deleteUser.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      });
  },
});

export default userSlice.reducer;
