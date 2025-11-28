import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchUsersApi, addUserApi } from "./UsersApi";

// STEP 9: Async action - users fetch karta hai
export const fetchUsers = createAsyncThunk(
    "users/fetch", 
    async (_, { rejectWithValue }) => {
        try {
            console.log('🔄 STEP 9.1: fetchUsers thunk shuru');
            const data = await fetchUsersApi(); // STEP 9.2: API call karta hai
            console.log('✅ STEP 9.3: fetchUsers thunk successful');
            return data; // STEP 9.4: Data Redux ko return karta hai
        } catch (error) {
            console.log('❌ STEP 9.5: fetchUsers thunk failed');
            return rejectWithValue(error) // STEP 9.6: Error Redux ko return karta hai
        }
    }
);

// STEP 10: Async action - naya user add karta hai
export const addUser = createAsyncThunk(
    'users/add', 
    async (name, { rejectWithValue }) => {
        try {
            console.log('🔄 STEP 10.1: addUser thunk shuru');
            const data = await addUserApi(name); // STEP 10.2: API call karta hai
            console.log('✅ STEP 10.3: addUser thunk successful');
            return data; // STEP 10.4: New user data return karta hai
        } catch (error) {
            console.log('❌ STEP 10.5: addUser thunk failed');
            return rejectWithValue(error); // STEP 10.6: Error return karta hai
        }
    }
);

// STEP 11: Redux slice banata hai - state management ke liye
const UsersSlice = createSlice({
    name: 'users',
    initialState: {
        list: [],       // STEP 11.1: Users ki list
        status: 'idle', // STEP 11.2: Current status (idle, loading, succeeded, failed)
        error: null,    // STEP 11.3: Error message
    },
    reducers: {},

    // STEP 12: Async actions ke results handle karta hai
    extraReducers: (builder) => {
        builder
            // 🔄 FETCH USERS CASES
            .addCase(fetchUsers.pending, (state) => {
                console.log('📥 STEP 12.1: fetchUsers.pending - loading state');
                state.status = 'loading'; // STEP 12.2: Loading state set karta hai
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                console.log('✅ STEP 12.3: fetchUsers.fulfilled - data mil gaya');
                state.status = 'succeeded'; // STEP 12.4: Success state set karta hai
                state.list = action.payload; // STEP 12.5: Users list update karta hai
                console.log('📋 Users list updated with:', action.payload.length, 'users');
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                console.log('❌ STEP 12.6: fetchUsers.rejected - error aaya');
                state.status = 'failed'; // STEP 12.7: Failed state set karta hai
                state.error = action.payload || 'Failed to fetch users' // STEP 12.8: Error message set karta hai
            })

            // ➕ ADD USER CASES  
            .addCase(addUser.fulfilled, (state, action) => {
                console.log('✅ STEP 12.9: addUser.fulfilled - naya user add hua');
                state.list.push(action.payload); // STEP 12.10: New user ko list mein add karta hai
                console.log('👤 New user added:', action.payload.name);
            })
            .addCase(addUser.rejected, (state, action) => {
                console.log('❌ STEP 12.11: addUser.rejected - user add nahi hua');
                state.error = action.payload || "Failed to add user" // STEP 12.12: Error message set karta hai
            })
    },
});

export default UsersSlice.reducer;