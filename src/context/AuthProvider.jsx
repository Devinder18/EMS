import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage, updateEmployeesLocalStorage } from '../utils/localStorage' 

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const [userData, setUserData] = useState(null)

    const updateUserDataAndStorage = (update) => {
        setUserData(prevUserData => {
            const newUserData = typeof update === 'function' ? update(prevUserData) : update;

            // 1. Persist data to localStorage
            if (newUserData) {
                 updateEmployeesLocalStorage(newUserData);
            }
           
            // 2. Return the new state value for React to update the state
            return newUserData;
        });
    }

    useEffect(() => {
        // --- INITIAL LOAD ---
        setLocalStorage() 
        const {employees} = getLocalStorage()
        setUserData(employees) 
        
        // --- FIX: CROSS-TAB SYNCHRONIZATION ---
        const handleStorageChange = (event) => {
            // Only proceed if the 'employees' key changed externally
            if (event.key === 'employees') {
                const newEmployees = JSON.parse(event.newValue);
                if (newEmployees) {
                    // Update the state in THIS tab, forcing a re-render
                    setUserData(newEmployees);
                }
            }
        };

        // Attach the listener to the window object
        window.addEventListener('storage', handleStorageChange);

        // Cleanup the listener when the component unmounts
        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
        // Dependency array is empty to run once on mount
    }, [])
    
    return (
        <div>
            <AuthContext.Provider value={[userData, updateUserDataAndStorage]}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider