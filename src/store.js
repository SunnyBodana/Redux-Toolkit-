import { configureStore } from '@reduxjs/toolkit';
import userReducer from './Feachers/users/UsersSlice';

// STEP 1: Redux store create karna - pure app ka global state management
export const store = configureStore({
    reducer: {
        users: userReducer, // STEP 2: Users feature ko store mein register karna
    }
});

export default store;