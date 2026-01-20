import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)
  // State now stores only the email/identifier, not the full data object
  const [loggedInUserEmail, setLoggedInUserEmail] = useState(null) 
  const [userData, updateUserDataAndStorage] = useContext(AuthContext) 

  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser')
    
    if(loggedInUser){
      const userDataFromStorage = JSON.parse(loggedInUser)
      setUser(userDataFromStorage.role)
      // Get the email from local storage, or 'admin@example.com' if admin
      setLoggedInUserEmail(userDataFromStorage.data ? userDataFromStorage.data.email : (userDataFromStorage.role === 'admin' ? 'admin@example.com' : null)) 
    }
  },[])

  const handleLogin = (email, password) => {
    // Using 'admin@example.com'
    if (email == 'admin@example.com' && password == '123') {
      setUser('admin')
      setLoggedInUserEmail('admin@example.com')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (userData) {
      const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee) {
        setUser('employee')
        setLoggedInUserEmail(employee.email) // Set employee email
        // Store only the minimal info needed for session persistence
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data:{email: employee.email, firstName: employee.firstName} })) 
      }
    }
    else {
      alert("Invalid Credentials")
    }
  }

  // Find the employee's data from the master list
  let employeeDataToPass = null;
  if (user === 'employee' && userData && loggedInUserEmail) {
    employeeDataToPass = userData.find(e => e.email === loggedInUserEmail);
  }


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user === 'admin' 
        ? <AdminDashboard changeUser={setUser} /> 
        // Pass the entire master list (allUsersData) and the loggedInUserEmail
        : (user === 'employee' && employeeDataToPass
          ? <EmployeeDashboard 
                changeUser={setUser} 
                loggedInUserEmail={loggedInUserEmail} 
                allUsersData={userData} 
            /> 
          : null) 
      }
    </>
  )
}

export default App