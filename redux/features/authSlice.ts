import { api } from "@/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async (data: { email: string; password: string }, thunkAPI) => {
        try {
            const res = await api.post('/auth/login', data);
            return res.data;
        } catch (e: any) {
            return thunkAPI.rejectWithValue(e.response.data.message)
        }
    }
);

export const registerUser = createAsyncThunk(
    'auth/registerUser',
    async (data: { name: string, email: string, password: string }, thunkAPI) => {
        try {
            const res = await api.post ('/auth/register', data)
            return res.data;
        } catch (e: any) {
            return thunkAPI.rejectWithValue(e.response.data.message)
        }
    }
);

export const loadUser = createAsyncThunk(
    '/auth/loadUser',
    async (_, thunkAPI) => {
        try {
            const res = await api.get('/auth/me');
            return res.data;
        } catch (e: any) {
            return thunkAPI.rejectWithValue(null);
        }
    }
);


const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        loading: false,
        error: null as string | null,
    },
    reducers: {
        logout: (state) => {
            state.user = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // login
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // register
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // load user
            .addCase(loadUser.fulfilled, (state, action) => {
                state.user = action.payload?.user || null;
            });
    }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;