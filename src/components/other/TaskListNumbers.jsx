import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
        
        {/* New Task: bg-blue-600 */}
        <div className='rounded-xl w-[45%] py-6 px-9 bg-blue-600'>
            <h2 className='text-3xl font-bold'>{data.taskCounts.newTask}</h2>
            <h3 className='text-xl mt-0.5 font-medium'>New Task</h3>
        </div>
        {/* Completed Task: bg-green-600 */}
        <div className='rounded-xl w-[45%] py-6 px-9 bg-green-600'>
            <h2 className='text-3xl font-bold'>{data.taskCounts.completed}</h2>
            <h3 className='text-xl mt-0.5 font-medium'>Completed Task</h3>
        </div>
        {/* Accepted Task: bg-yellow-600. Removed explicit black text for better contrast. */}
        <div className='rounded-xl w-[45%] py-6 px-9 bg-yellow-600 '>
            <h2 className='text-3xl font-bold'>{data.taskCounts.active}</h2>
            <h3 className='text-xl mt-0.5 font-medium'>Accepted Task</h3>
        </div>
        {/* Failed Task: bg-red-600 */}
        <div className='rounded-xl w-[45%] py-6 px-9 bg-red-600'>
            <h2 className='text-3xl font-bold'>{data.taskCounts.failed}</h2>
            <h3 className='text-xl mt-0.5 font-medium'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers