import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

// Accept new props: updateUserData and loggedInUserEmail
const TaskList = ({ data, updateUserData, loggedInUserEmail }) => {
    return (
        <div id='tasklist' className='h-[50%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-1 mt-16'>
            {data.tasks.map((elem, idx) => {
                // Prepare common props to pass down to ALL task cards
                const taskProps = { 
                    key: idx, 
                    data: elem, 
                    originalTaskIndex: idx, 
                    updateUserData, // Critical for state modification
                    loggedInUserEmail // Critical for finding the employee in the master list
                } 

                if (elem.active) {
                    return <AcceptTask {...taskProps} /> 
                }
                if (elem.newTask) {
                    return <NewTask {...taskProps} /> 
                }
                // FIX: Ensure CompleteTask receives necessary props
                if (elem.completed) {
                    return <CompleteTask {...taskProps} /> 
                }
                // FIX: Ensure FailedTask receives necessary props
                if (elem.failed) {
                    return <FailedTask {...taskProps} /> 
                }
                return null
            })}
        </div>
    )
}

export default TaskList