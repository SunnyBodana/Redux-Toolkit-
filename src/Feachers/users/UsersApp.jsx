import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, addUser } from './UsersSlice';
import './UsersApp.css';

// STEP 13: Main component - UI dikhata hai
const UsersApp = () => {
    // STEP 14: Redux hooks use karta hai
    const dispatch = useDispatch(); // STEP 14.1: Actions bhejne ke liye
    const { list, status, error } = useSelector((state) => state.users); // STEP 14.2: State access karta hai
    
    // STEP 15: Local state - form input ke liye
    const [name, setName] = useState('');

    // STEP 16: Component load hote hi users fetch karta hai
    useEffect(() => {
        console.log('🚀 STEP 16.1: Component mounted - fetching users...');
        dispatch(fetchUsers()); // STEP 16.2: fetchUsers action dispatch karta hai
    }, [dispatch]);

    // STEP 17: Form submit handle karta hai - naya user add karta hai
    const handleAdd = async (e) => {
        e.preventDefault(); // STEP 17.1: Form default behavior rokta hai
        if (!name.trim()) {
            console.log('⚠️ STEP 17.2: Empty name - return kar raha hoon');
            return; // STEP 17.3: Agar name empty hai toh return
        }
        console.log('👤 STEP 17.4: Adding new user:', name);
        await dispatch(addUser(name)); // STEP 17.5: addUser action dispatch karta hai
        setName(''); // STEP 17.6: Input field clear karta hai
        console.log('✅ STEP 17.7: User add process complete');
    };

    // STEP 18: UI render karta hai
    return (
        <div className="app-container">
            <h2 className="title">Users Management (with Axios + RTK)</h2>

            {/* STEP 19: Add user form */}
            <form onSubmit={handleAdd} className="form">
                <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)} // STEP 19.1: Input change handle karta hai
                    placeholder="Enter name"
                    className="input"
                />
                <button type="submit" className="btn">Add User</button>
            </form>

            {/* STEP 20: Loading state dikhata hai */}
            {status === 'loading' && <p className="loading">Loading users...</p>}
            
            {/* STEP 21: Error state dikhata hai */}
            {error && <p className="error">Error: {error}</p>}

            {/* STEP 22: Users list dikhata hai */}
            <ul className="user-list">
                {list.map((user) => (
                    <li key={user.id} className="user-item">
                        {user.name} {/* STEP 22.1: Har user ka name dikhata hai */}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UsersApp;