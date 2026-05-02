import React, { useState, useEffect } from 'react';
import TaskList from './TaskList';
import SmartInsights from './SmartInsights';
import QuoteWidget from './QuoteWidget';
import TaskForm from './TaskForm';

const Dashboard = () => {

    const [tasks, setTasks] = useState(()=>{
        let savedTasks = localStorage.getItem('tasks');

        if(savedTasks){
            return JSON.parse(savedTasks);
        }
        return [];
    });

    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(()=>{
        let interval = setInterval(()=>{
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return ()=> clearInterval(interval);
    }, []);

    function addTask(formData){
        let newTask = {
            id: Date.now(),
            task: formData.task,
            note: formData.note,
            priority: formData.priority,
            done: false
        };
        setTasks((prevTasks)=>{ 
            return [...prevTasks, newTask]
        });
    }

    function toggleDone(id){
        setTasks((prevTasks)=>{
            return prevTasks.map((item)=>{
                if(item.id === id){
                    return {...item, done: !item.done}
                }
                return item;
        });
    })
}

function deleteTask(id){
    setTasks((prevTasks)=>{
        return prevTasks.filter((item)=> item.id !== id);
    })}

let completedTasks = tasks.filter((item)=> item.done).length;
let pendingTasks = tasks.length - completedTasks;
let progress = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

return(
    <div className='dashboard'>
        <div className='topbar'>
            <div className='title'>
                <h1>AI Productivity Dashboard</h1>
                <p>Focus Smarter, Not Harder</p>
            </div>
            <div className='time-box'>
                <h3>{time}</h3>
                <p>{new Date().toDateString()}</p>
            </div>
        </div>

        <div className='card-grid'>
            <div className='card'>
                <h3>Total Tasks</h3>
                <p>{tasks.length}</p>
            </div>

            <div className='card'>
                <h3>Completed Tasks</h3>
                <p>{completedTasks}</p>
            </div>

            <div className='card'>
                <h3>Pending Tasks</h3>
                <p>{pendingTasks}</p>
            </div>

            <div className='card'>
                <h3>Progress</h3>
                <p>{progress}%</p>
                <div className='progress-bar'>
                    <div className='progress' style={{ width: `${progress}%` }}></div>
                </div>
            </div>
        </div>
        <div className='main-grid'>
            <div>
                <div className='card'>
                    <h2>Add Task</h2>
                    <TaskForm addTask={addTask}/>
                </div>

                <div className='card'>
                    <h2>Task List</h2>
                    <TaskList
                    tasks={tasks}
                    toggleDone={toggleDone}
                    deleteTask={deleteTask}
                    />
                </div>
            </div>
            <div className='card'>
                <QuoteWidget/>
            </div>
            <div>
                <SmartInsights tasks={tasks}/>
            </div>
        </div>
        
    </div>
    )
  }


export default Dashboard;