import React from 'react'

const NewTask = ({ data, originalTaskIndex, updateUserData, loggedInUserEmail }) => {

    const handleAcceptTask = () => {
        
        updateUserData(prevUserData => {
            const employeeIndex = prevUserData.findIndex(e => e.email === loggedInUserEmail);
            if (employeeIndex === -1) return prevUserData; 

            const newUserData = prevUserData.map((elem, idx) => {
                if (idx === employeeIndex) {
                    const newTasks = [...elem.tasks];
                    const taskToUpdate = { ...newTasks[originalTaskIndex] };
                    const newCounts = { ...elem.taskCounts };

                    taskToUpdate.newTask = false; 
                    taskToUpdate.active = true;  
                    
                    newCounts.newTask -= 1;
                    newCounts.active += 1;
                    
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

    // NEW: Delete logic for New Task
    const handleDeleteTask = () => {
        updateUserData(prevUserData => {
            const employeeIndex = prevUserData.findIndex(e => e.email === loggedInUserEmail);
            if (employeeIndex === -1) return prevUserData;

            const newUserData = prevUserData.map((elem, idx) => {
                if (idx === employeeIndex) {
                    const newTasks = elem.tasks.filter((_, taskIdx) => taskIdx !== originalTaskIndex);
                    const newCounts = { ...elem.taskCounts };

                    // Task is currently in 'newTask' status
                    newCounts.newTask -= 1;
                    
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
        <div className='flex-shrink-0 h-full w-[300px] p-5 bg-blue-600 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-gray-800 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>
            <div className='mt-6'>
                <button 
                    onClick={handleAcceptTask}
                    className='bg-white text-black rounded font-medium py-1 px-2 text-xs w-full hover:bg-gray-200 mb-2'>
                        Accept Task
                </button>
                {/* NEW: Delete button */}
                <button 
                    onClick={handleDeleteTask}
                    className='bg-red-500 rounded font-medium py-1 px-2 text-xs w-full hover:bg-red-600'>
                        Delete Task
                </button>
            </div>
        </div>
    )
}

export default NewTask