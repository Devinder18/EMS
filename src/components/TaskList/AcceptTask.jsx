import React from 'react'

const AcceptTask = ({ data, originalTaskIndex, updateUserData, loggedInUserEmail }) => {
    
    const handleTaskUpdate = (status) => {
        
        updateUserData(prevUserData => {
            const employeeIndex = prevUserData.findIndex(e => e.email === loggedInUserEmail);
            if (employeeIndex === -1) return prevUserData; 

            const newUserData = prevUserData.map((elem, idx) => {
                if (idx === employeeIndex) {
                    const newTasks = [...elem.tasks];
                    const taskToUpdate = { ...newTasks[originalTaskIndex] };
                    const newCounts = { ...elem.taskCounts };

                    taskToUpdate.active = false;
                    taskToUpdate.completed = status === 'completed';
                    taskToUpdate.failed = status === 'failed';
                    
                    newCounts.active -= 1; 
                    if (status === 'completed') {
                        newCounts.completed += 1; 
                    } else if (status === 'failed') {
                        newCounts.failed += 1; 
                    }
                    
                    newTasks[originalTaskIndex] = taskToUpdate;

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

    // NEW: Delete logic for Active Task
    const handleDeleteTask = () => {
        updateUserData(prevUserData => {
            const employeeIndex = prevUserData.findIndex(e => e.email === loggedInUserEmail);
            if (employeeIndex === -1) return prevUserData;

            const newUserData = prevUserData.map((elem, idx) => {
                if (idx === employeeIndex) {
                    const newTasks = elem.tasks.filter((_, taskIdx) => taskIdx !== originalTaskIndex);
                    const newCounts = { ...elem.taskCounts };

                    // Task is currently in 'active' status
                    newCounts.active -= 1;
                    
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
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-yellow-600 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-gray-800 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm text-black'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold text-black'>{data.taskTitle}</h2>
            <p className='text-sm mt-2 text-black'>
                {data.taskDescription}
            </p>
            <div className='flex flex-wrap justify-between mt-6 '>
                <button 
                    onClick={() => handleTaskUpdate('completed')}
                    className='bg-green-700 hover:bg-green-800 rounded font-medium py-1 px-2 text-xs w-[48%] mb-2'>
                        Mark as Completed
                </button>
                <button 
                    onClick={() => handleTaskUpdate('failed')}
                    className='bg-red-700 hover:bg-red-800 rounded font-medium py-1 px-2 text-xs w-[48%] mb-2'>
                        Mark as Failed
                </button>
                {/* NEW: Delete button spaning full width */}
                <button 
                    onClick={handleDeleteTask}
                    className='bg-gray-800 hover:bg-gray-900 rounded font-medium py-1 px-2 text-xs w-full'>
                        Delete Task
                </button>
            </div>
        </div>
  )
}

export default AcceptTask