import axios from "axios";

const API_URL = 'https://jsonplaceholder.typicode.com/users';

// STEP 7: API function - server se users fetch karta hai
export const fetchUsersApi = async () => {
    try {
        console.log('🔄 STEP 7.1: API call shuru - fetching users from server');
        const response = await axios.get(API_URL);
        console.log('✅ STEP 7.2: API call successful - users mil gaye');
        return response.data; // STEP 7.3: Data return karta hai
    }
    catch (error) {
        console.log('❌ STEP 7.4: API call failed - error aaya');
        throw error.response?.data || error.message; // STEP 7.5: Error throw karta hai
    }
}

// STEP 8: API function - naya user add karta hai
export const addUserApi = async (name) => {
    try {
        console.log('🔄 STEP 8.1: Add user API call shuru');
        const response = await axios.post(API_URL, { name });
        console.log('✅ STEP 8.2: User successfully added via API');
        return response.data; // STEP 8.3: New user data return karta hai
    }
    catch (error) {
        console.log('❌ STEP 8.4: Add user API call failed');
        throw error.response?.data || error.message; // STEP 8.5: Error throw karta hai
    }
}