import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

// Accept the updateUserData prop
const AllTask = ({ updateUserData }) => {

   // We get the current userData from the context for DISPLAY ONLY
   const [userData] =  useContext(AuthContext) 
   const [expandedEmployeeId, setExpandedEmployeeId] = useState(null)

   // Function to toggle the expanded state
   const toggleExpand = (id) => {
       setExpandedEmployeeId(prevId => prevId === id ? null : id);
   }

    // Admin Delete Task Logic
    const handleDeleteTask = (employeeId, taskIndex, taskStatus) => {
        
        // Use the functional update form on the setter received via prop
        updateUserData(prevUserData => {
            if (!prevUserData) return [];

            // Use map to immutably update the employee array
            const newUserData = prevUserData.map(elem => {
                // Find the target employee by ID
                if (elem.id === employeeId) {
                    // Create a new tasks array without the deleted task
                    const newTasks = elem.tasks.filter((_, idx) => idx !== taskIndex);
                    
                    // Update task counts based on the deleted task's status
                    const newCounts = { ...elem.taskCounts };
                    if (taskStatus.newTask) {
                        newCounts.newTask -= 1;
                    } else if (taskStatus.active) {
                        newCounts.active -= 1;
                    } else if (taskStatus.completed) {
                        newCounts.completed -= 1;
                    } else if (taskStatus.failed) {
                        newCounts.failed -= 1;
                    }

                    // Return the new, immutable employee object
                    return {
                        ...elem,
                        tasks: newTasks,
                        taskCounts: newCounts
                    };
                }
                return elem; // Return unchanged employees
            });

            return newUserData;
        });
    }


   // Helper function to render status tags
   const renderTaskStatus = (task) => {
       // Using colors consistent with the new scheme
       if (task.newTask) return <span className='text-sm font-semibold text-blue-400'>(New)</span>;
       if (task.active) return <span className='text-sm font-semibold text-yellow-400'>(Active)</span>;
       if (task.completed) return <span className='text-sm font-semibold text-green-400'>(Completed)</span>;
       if (task.failed) return <span className='text-sm font-semibold text-red-600'>(Failed)</span>;
       return null;
   };

   
  return (
    <div className='bg-[#1c1c1c] p-5 rounded mt-5'>
        <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded text-black'>
            <h2 className='text-lg font-medium w-1/5'>Employee Name</h2>
            <h3 className='text-lg font-medium w-1/5'>New Task</h3>
            <h5 className='text-lg font-medium w-1/5'>Active Task</h5>
            <h5 className='text-lg font-medium w-1/5'>Completed</h5>
            <h5 className='text-lg font-medium w-1/5'>Failed</h5>
        </div>
        <div className=''>
        {userData.map(function(elem,idx){
            const isExpanded = elem.id === expandedEmployeeId;
            return (
                <div key={idx} className='mb-2 rounded'>
                    {/* Employee Summary Row (Clickable) */}
                    <div 
                        className='border-2 border-emerald-500 py-2 px-4 flex justify-between rounded cursor-pointer hover:bg-[#2a2a2a]'
                        onClick={() => toggleExpand(elem.id)}
                    >
                        <h2 className='text-lg font-medium w-1/5'>{elem.firstName}</h2>
                        <h3 className='text-lg font-medium w-1/5 text-blue-400'>{elem.taskCounts.newTask}</h3>
                        <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskCounts.active}</h5>
                        <h5 className='text-lg font-medium w-1/5 text-green-400'>{elem.taskCounts.completed}</h5> 
                        <h5 className='text-lg font-medium w-1/5 text-red-600'>{elem.taskCounts.failed}</h5>
                    </div>

                    {/* Task Details Section (Collapsible) */}
                    {isExpanded && (
                        <div className='bg-[#222] p-4 mt-1 rounded-b border-l-2 border-r-2 border-b-2 border-emerald-500'>
                            <h4 className='text-xl font-semibold mb-3 border-b border-gray-600 pb-2'>
                                {elem.firstName}'s Tasks ({elem.tasks.length})
                            </h4>
                            {elem.tasks.length === 0 ? (
                                <p className='text-gray-400'>No tasks assigned.</p>
                            ) : (
                                <div className='grid grid-cols-1 gap-3'>
                                    {elem.tasks.map((task, taskIdx) => (
                                        <div key={taskIdx} className='p-3 bg-[#333] rounded flex justify-between items-start'>
                                            <div className='w-4/5'>
                                                <div className='flex items-center gap-3 mb-1'>
                                                    <h6 className='text-base font-medium'>{task.taskTitle}</h6>
                                                    <span className='bg-gray-700 text-xs px-2 py-0.5 rounded'>{task.category}</span>
                                                    {renderTaskStatus(task)} 
                                                </div>
                                                <p className='text-sm text-gray-400'>{task.taskDescription}</p>
                                            </div>
                                            <div className='w-1/5 text-right flex flex-col items-end'>
                                                <p className='text-xs text-gray-500 mb-1'>Due: {task.taskDate}</p>
                                                {/* Admin Delete Button */}
                                                <button 
                                                    onClick={() => handleDeleteTask(elem.id, taskIdx, task)}
                                                    className='bg-red-700 hover:bg-red-800 text-white font-medium py-1 px-2 text-xs rounded mt-2'
                                                >
                                                    Delete Task
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )
        })}
        </div>
        
        
    </div>
  )
}

export default AllTask