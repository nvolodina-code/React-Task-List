import TaskItem from './TaskItem'

function TaskList({tasks, onComplete, onDelete}) {
    
    return (
        <div>
            <ul>
                {tasks.map(task => (
                    <TaskItem 
                        key={task.id} 
                        task={task} 
                        onComplete={() => onComplete(task.id)} 
                        onDelete={() => onDelete(task.id)}
                    />
                ))}
            </ul>
        </div>
    )
}

export default TaskList