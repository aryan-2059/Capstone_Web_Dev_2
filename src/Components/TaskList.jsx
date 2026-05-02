import React from 'react';

const TaskList = ({tasks, toggleDone, deleteTask}) => {
    return(
        <div>
            {
                tasks.length === 0
                ? <p>No tasks yet!</p>
                : tasks.map((item)=>{
                    return(
                        <div key={item.id} className={`task-item ${item.done ? 'done' : ''}`}>
                            <div>
                                <h3>{item.task}</h3>
                                <p>{item.note}</p>
                                <p>Priority: {item.priority}</p>
                            </div>

                            <div className='task-btns'>
                                <button onClick={()=> toggleDone(item.id)}>
                                    {item.done ? 'Undo' : 'Done'}
                                </button>
                                <button onClick={()=> deleteTask(item.id)}>Delete</button>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}
export default TaskList;