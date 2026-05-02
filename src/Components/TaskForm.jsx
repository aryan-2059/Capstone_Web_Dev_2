import React, { useState } from 'react';

const TaskForm = ({ addTask}) => {
    const [formData, setFormData] = useState({
        task: '',
        note: '',
        priority: 'medium'
    })

    function changeHandler(e){
        setFormData((prevItem) =>{
            return {
                ...prevItem,
                [e.target.name] : e.target.value
            }
        } )
    }

    function submitHandler(e){
        e.preventDefault();
        if(formData.task.trim() === ''){
            alert('Task cannot be empty');
            return;
        }
        addTask(formData);
        setFormData({
            task: '',
            note: '',
            priority: 'medium'
        })
    }

    return (
        <div>
            <form onSubmit={submitHandler} className='form'>
                <input
                    onChange={changeHandler}
                    type = 'text' 
                    name = 'task'
                    value = {formData.task}
                    placeholder = 'Enter task'
                />

                <textarea 
                    onChange={changeHandler}
                    name="note"
                    value = {formData.note}
                    placeholder = 'Enter note'
                ></textarea>

                <select 
                    name="priority" 
                    onChange={changeHandler} 
                    value = {formData.priority}>
                    
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>

                </select>
                <button type='submit'>Add Task</button>
            </form>
        </div>
    )
}

export default TaskForm;