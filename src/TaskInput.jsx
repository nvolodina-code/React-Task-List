function TaskInput({value, onChange, onAdd}) {
    
    return (
        <div className="flex">
            <input 
                className="bg-bg border border-border rounded-l-lg border-r-0 text-text flex-1 px-5 py-3 text-[1.4rem] focus:outline-none focus:border-accent" 
                type="text" 
                value={value} 
                onChange={onChange} />
            <button onClick={onAdd} className="cursor-pointer text-[1.6rem] py-[0.75rem] px-[1.5rem] bg-accent text-bg border border-accent rounded-tr-[0.6rem] rounded-br-[0.6rem] hover:bg-transparent hover:text-accent">Add Task</button>
        </div>
    )
}

export default TaskInput