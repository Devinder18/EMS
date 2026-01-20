import React from 'react'

const FailedTask = ({ data, originalTaskIndex, updateUserData, loggedInUserEmail }) => {
    
    // NEW: Delete logic for Failed Task
    const handleDeleteTask = () => {
        updateUserData(prevUserData => {
            const employeeIndex = prevUserData.findIndex(e => e.email === loggedInUserEmail);
            if (employeeIndex === -1) return prevUserData;

            const newUserData = prevUserData.map((elem, idx) => {
                if (idx === employeeIndex) {
                    const newTasks = elem.tasks.filter((_, taskIdx) => taskIdx !== originalTaskIndex);
                    const newCounts = { ...elem.taskCounts };

                    // Task is currently in 'failed' status
                    newCounts.failed -= 1;
                    
                    const updatedEmployee = { 
                        ...elem,
                        tasks: newTasks,
                        taskCounts: newCounts
                    };

                    localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: updatedEmployee }));

                    return updatedEmployee;
                }
                return elem;
            });

            return newUserData;
        });
    };

  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-red-600 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-gray-800 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>
            <div className='mt-6'>
                <button className='w-full bg-red-800 hover:bg-red-900 rounded font-medium py-1 px-2 text-xs mb-2'>Failed</button>
                {/* NEW: Delete button */}
                <button 
                    onClick={handleDeleteTask}
                    className='bg-gray-800 hover:bg-gray-900 rounded font-medium py-1 px-2 text-xs w-full'>
                        Delete Task
                </button>
            </div>
        </div>
  )
}

export default FailedTask