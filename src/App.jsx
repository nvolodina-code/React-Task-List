import { useState, useEffect } from 'react'
import TaskInput from './TaskInput'
import TaskList from './TaskList'


function App() {
	const [tasks, setTasks] = useState(() => {
		const saved = localStorage.getItem('tasks')
		return saved ? JSON.parse(saved) : []
	})
	const [inputValue, setInputValue] = useState('')

	useEffect(() => {
		localStorage.setItem('tasks', JSON.stringify(tasks))
	}, [tasks])

	const handleInputChange = (e) => {
		setInputValue(e.target.value)
	}

	const handleOnAdd = () => {
		if(!inputValue.trim()) return;

		const newTask = {
			id: Date.now(),
			text: inputValue,
			completed: false
		}

		setTasks([...tasks, newTask])
		setInputValue('')
	}

	const handleDelete = (id) => {
		setTasks(tasks.filter(task => task.id !== id))
	}

	const handleToggleComplete = (id) => {
		setTasks(tasks.map(task =>
			task.id === id ? { ...task, completed: !task.completed } : task
		))
	}
	return (
		<div className="flex items-center justify-center min-h-screen bg-bg">
			<div className='bg-bg rounded-[0.6rem] shadow-card mx-auto max-w-[48rem] p-[3.2rem] w-[100%]'>
				<h1 className="text-text font-domine text-[3rem] font-semibold mb-[0.8rem]">React Task List</h1>
				<p className='text-muted text-[1.4rem] gap-[1.2rem] pt-[3rem] pb-[1rem]'>{tasks.filter(t => !t.completed).length} tasks remaining</p>
				<TaskInput value={inputValue} onChange={handleInputChange} onAdd={handleOnAdd} />
				<TaskList tasks={tasks} onDelete={handleDelete} onComplete={handleToggleComplete} />
			</div>
		</div>
	)
}

export default App