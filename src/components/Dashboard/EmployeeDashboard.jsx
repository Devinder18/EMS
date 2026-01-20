import React, { useContext } from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import { AuthContext } from '../../context/AuthProvider'

const EmployeeDashboard = (props) => {

  const [userData, updateUserDataAndStorage] = useContext(AuthContext) 

  const employeeData = props.allUsersData.find(
    e => e.email === props.loggedInUserEmail
  );

  if (!employeeData) return null;

  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
        <Header changeUser={props.changeUser} data={employeeData}/>
        <TaskListNumbers data={employeeData} />
        <TaskList 
          data={employeeData} 
          updateUserData={updateUserDataAndStorage} 
          loggedInUserEmail={props.loggedInUserEmail} 
        />
    </div>
  )
}

export default EmployeeDashboard
