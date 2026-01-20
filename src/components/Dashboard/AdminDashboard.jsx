import React, { useContext } from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'
import { AuthContext } from '../../context/AuthProvider' 

const AdminDashboard = (props) => {
    const [userData, updateUserDataAndStorage] = useContext(AuthContext); 

    return (
        <div className='h-screen w-full p-7'>
            <Header changeUser={props.changeUser} />
            <CreateTask />
            <AllTask updateUserData={updateUserDataAndStorage} /> 
        </div>
    )
}

export default AdminDashboard
