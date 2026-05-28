
function TaskItem({task, onComplete, onDelete}) {
    
    return (
        <div className="flex text-[1.6rem] gap-[1.2rem] justify-between py-[2rem] border-b border-border">
            <p className="flex items-center justify-between list-none leading-normal" style={{textDecoration: task.completed ? 'line-through' : 'none'}}>{task.text}</p>
            <div className="flex flex-col">
                <button onClick={onComplete} className="text-[1.6rem] px-[1.5rem] py-[0.75rem] bg-transparent border border-accent rounded-[0.6rem] text-accent hover:bg-accent hover:text-bg cursor-pointer mb-5">Completed</button>
                <button onClick={onDelete} className="text-[1.6rem] px-[1.5rem] py-[0.75rem] cursor-pointer bg-delete border border-delete rounded-[0.6rem] text-bg hover:bg-bg border hover:border-delete hover:text-delete">Delete</button>
            </div>
        </div>
    )
}

export default TaskItem