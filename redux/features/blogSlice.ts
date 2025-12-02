import { api } from "@/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchBlogs = createAsyncThunk(
  "/blogs/fetchAll",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("blogs");
      return res.data.blogs;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const fetchBlogById = createAsyncThunk(
  "/blogs/fetchOne",
  async (id: string, thunkAPI) => {
    try {
      const res = await api.get(`/blogs/${id}`);
      return res.data.blog;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const createBlog = createAsyncThunk(
  "/blogs/createBlog",
  async (data: { title: string; content: string; image: string }, thunkAPI) => {
    try {
      const res = await api.post("/blogs", data);
      return res.data.blog;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

const blogSlice = createSlice({
  name: "blogs",
  initialState: {
    blogs: [],
    selectedBlog: null,
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch all
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs = action.payload;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // fetch one
      .addCase(fetchBlogById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBlogById.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs = action.payload;
      })
      .addCase(fetchBlogById.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // create
      .addCase(createBlog.pending, (state) => {
        state.loading = true;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs = action.payload;
      })
      .addCase(createBlog.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export default blogSlice.reducer;