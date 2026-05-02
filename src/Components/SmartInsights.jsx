import React from 'react';

const SmartInsights = ({tasks})=>{ //this is a child component of Dashboard.jsx, it receives the tasks state as a prop

    let completedTasks = tasks.filter((item)=> item.done).length;
    let pendingTasks = tasks.length - completedTasks;

    let msg = '';

    if(tasks.length === 0){
        msg = 'No tasks yet! Add some tasks to see insights.'
    }
    else if(pendingTasks > 5){
        msg = 'You have a lot of pending tasks! Try to complete some.'
    }
    else if(completedTasks === tasks.length && tasks.length > 0){
        msg = 'Great job! All tasks are completed.'
    }
    else{
        msg= 'You are on the right track! Keep going to complete your tasks.'
    }

    return(
        <div>
            <h2>Smart Insights</h2>
            <p>{msg}</p>
        </div>
    )

}

export default SmartInsights;