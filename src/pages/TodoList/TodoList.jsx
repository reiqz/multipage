import { useEffect, useState } from 'react'
import { fetchTodos } from '../../data/todos'

import './TodoList.css'

function TodoList() {

    // todosRaw -> filters -> todos -> display
    // todosRaw
    const [todosRaw, setTodosRaw] = useState([])
    // filters
    const [onlyWaiting, setOnlyWaiting] = useState(false)
    const [itemsPerPage, setItemPerPage] = useState(5)
    // todos
    const [todos, setTodos] = useState([])
    // display
    const [numPages, setNumPages] = useState(1)
    const [curPage, setCurPage] = useState(1)
    // new todo
    const [newTodoTitle, setNewTodoTitle] = useState('')
    const [showModal, setShowModal] = useState(false)

    useEffect(() => {
        // curPage > numPages ? setCurPage(numPages) : null
        // setCurPage((prev) => (prev > numPages ? numPages : prev))
        setCurPage(1)
    }, [numPages])

    useEffect(() => {
        console.log(`curPage: ${curPage}`)
    }, [curPage])

    useEffect(() => {
        console.log(`itemsPerPage: ${itemsPerPage}`)
        setNumPages(Math.ceil(todosRaw.length / itemsPerPage))
    }, [itemsPerPage, todosRaw])


    useEffect(() => {
        console.log(`onlyWaiting: ${onlyWaiting}`)
    }, [onlyWaiting])


    useEffect(() => {
        setTodosRaw(fetchTodos())
    }, []) //load

    const toggleTodo = (id) => {
        setTodosRaw((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        )
    }

    const deleteTodo = (id) => {
        setTodosRaw((prev) => prev.filter((todo) => todo.id !== id))
    }

    const addTodo = () => {
        if (newTodoTitle.trim()) {
            const maxId = todosRaw.length > 0 ? Math.max(...todosRaw.map(todo => todo.id)) : 0;
            const newId = maxId + 1;
            const newTodo = {
                userId: 1,
                id: newId,
                title: newTodoTitle.trim(),
                completed: false
            }
            setTodosRaw((prev) => [...prev, newTodo])
            setNewTodoTitle('')
        }
    }

    useEffect(() => {
        let filtered = onlyWaiting ? todosRaw.filter((todo) => !todo.completed) : todosRaw;
        setNumPages(Math.ceil(filtered.length / itemsPerPage));
        const startIndex = (curPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        setTodos(filtered.slice(startIndex, endIndex));
    }, [todosRaw, onlyWaiting, itemsPerPage, curPage])

    return (
        <div className='todo-container'>
            {/* filters */}
            <div className='todo-filters-container'>
                <div className='add-todo-section'>
                    <button className='btn btn-success' onClick={() => setShowModal(true)}>
                        <i className='bi bi-plus'></i> Add Todo
                    </button>
                </div>
                <div className='filter-section'>
                    <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" role="switch" id="switchCheckChecked"
                            checked={onlyWaiting}
                            onChange={(e) => { setOnlyWaiting(e.target.checked) }}
                        />

                        <label className="form-check-label" htmlFor="switchCheckChecked">
                            Show only waiting
                        </label>
                    </div>
                    <select className="form-select" aria-label="Default select example" defaultValue={5} style={{ width: '200px' }}
                        onChange={(e) => { setItemPerPage(Number(e.target.value)) }}
                    >
                        <option value={5} selected>5 items per page</option>
                        <option value={10}>10 items per page</option>
                        <option value={50}>50 items per page</option>
                        <option value={100}>100 items per page</option>
                    </select>
                </div>
            </div>

            {/* table */}
            <table className='table table-striped'>
                <thead className='table-dark'>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th style={{ textAlign: 'right' }}>Completed</th>
                    </tr>
                </thead>
                <tbody>


                    {/*                 <tr>
                        <td><span className='badge bg-secondary'>1</span></td>
                        <td style={{ textAlign: 'left' }}>ทำอะไรบางอย่าง</td>
                        <td style={{ textAlign: 'right' }}>เสร็จแล้ว <button className='btn btn-danger'><span className='bi bi-trash'></span></button></td>
                    </tr>
*/}
                    {todos.map((todo) => {
                        return (
                            <tr key={todo.id}>
                                <td><span className='badge bg-secondary'>{todo.id}</span></td>
                                <td style={{ textAlign: 'left' }}>{todo.title}</td>
                                <td style={{ textAlign: 'right' }}>
                                    <button
                                        className={'btn ' + (todo.completed ? 'btn-success' : 'btn-warning')}
                                        onClick={() => toggleTodo(todo.id)}
                                        style={{ marginRight: '50px' }}
                                    >
                                        {todo.completed ? "done" : "waiting"}
                                        &nbsp;
                                        <span className={'bi ' + (todo.completed ? 'bi-check' : 'bi-clock')}></span>
                                    </button>
                                    <button className='btn btn-danger' onClick={() => deleteTodo(todo.id)}>
                                        <span className='bi bi-trash'></span>
                                    </button>
                                </td>
                            </tr>
                        )
                    }
                    )}

                </tbody>
            </table>


            {/* pages control */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                <button className='btn btn-outline-primary' onClick={() => setCurPage(1)} disabled={curPage === 1}>First</button>
                <button className='btn btn-outline-primary' onClick={() => { if (curPage > 1) setCurPage(curPage - 1) }} disabled={curPage === 1}>Previous</button>
                <span>{curPage}&nbsp;/&nbsp;{numPages}</span>
                <button className='btn btn-outline-primary' onClick={() => { if (curPage < numPages) setCurPage(curPage + 1) }} disabled={curPage === numPages}>Next</button>
                <button className='btn btn-outline-primary' onClick={() => setCurPage(numPages)} disabled={curPage === numPages}>Last</button>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Add New Todo</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label htmlFor="nextId" className="form-label">Next ID</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="nextId"
                                        value={todosRaw.length > 0 ? Math.max(...todosRaw.map(todo => todo.id)) + 1 : 1}
                                        disabled
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="todoTitle" className="form-label">Title</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="todoTitle"
                                        placeholder="Enter todo title"
                                        value={newTodoTitle}
                                        onChange={(e) => setNewTodoTitle(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="button" className="btn btn-primary" onClick={() => { addTodo(); setShowModal(false); }}>Add Todo</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {showModal && <div className="modal-backdrop fade show"></div>}
        </div>
    )
}

export default TodoList
