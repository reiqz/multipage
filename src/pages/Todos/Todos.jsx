import { useEffect, useState, useRef } from 'react'
import { Modal, Button, Form } from 'react-bootstrap'
import { fetchTodos } from '../../data/todos'
import 'bootstrap/dist/css/bootstrap.min.css';
import './Todos.css'

function Todos() {
    // raw data
    const [todosRaw, setTodosRaw] = useState([])

    // แก้จาก useRed() เป็น useRef()
    const newTitleRef = useRef()
    const newTdRef = useRef()

    // filters
    const [onlyWaiting, setOnlyWaiting] = useState(false)
    const [itemsPerPage, setItemsPerPage] = useState(5)

    // filtered todos
    const [todos, setTodos] = useState([])

    // pagination
    const [numPages, setNumPages] = useState(1)
    const [curPage, setCurPage] = useState(1)

    // modal state
    const [show, setShow] = useState(false)
    const handleClose = () => setShow(false)
    const handleShow = () => setShow(true)

    // save todo
    const saveClick = (id, title) => {
        if (!title) return
        // คำนวณ ID ใหม่จาก todosRaw
        const newId = todosRaw.reduce((prev, todo) => Math.max(prev, todo.id), -1) + 1
        setTodosRaw(prev => [...prev, { id: newId, title, completed: false }])
        newTitleRef.current.value = '' // reset input
        handleClose()
    }

    // load todos
    useEffect(() => {
        const data = fetchTodos() // ถ้าเป็น async ให้ใช้ fetchTodos().then(data => setTodosRaw(data))
        setTodosRaw(data)
    }, [])

    // filter + pagination
    useEffect(() => {
        let filtered = todosRaw
        if (onlyWaiting) filtered = todosRaw.filter(todo => !todo.completed)

        const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage))
        setNumPages(totalPages)

        const validPage = Math.min(curPage, totalPages)
        setCurPage(validPage)

        const startIndex = (validPage - 1) * itemsPerPage
        const endIndex = startIndex + itemsPerPage
        setTodos(filtered.slice(startIndex, endIndex))
    }, [todosRaw, onlyWaiting, itemsPerPage, curPage])

    // toggle waiting/done
    const toggleTodo = (id) => {
        setTodosRaw(prev =>
            prev.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        )
    }

    // delete todo
    const deleteTodo = (id) => {
        setTodosRaw(prev => prev.filter(todo => todo.id !== id))
    }

    return (
        <div className='todo-container'>

            {/* Modal */}
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add New Todo</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="todoTitle">
                            <Form.Label>ID</Form.Label>
                            <Form.Control 
                                value={todosRaw.reduce((prev, todo) => todo.id > prev ? todo.id : prev, -1) + 1}
                                autoFocus disabled={true} 
                                ref={newTdRef} 
                            />
                        </Form.Group>
                        <Form.Label>Title</Form.Label>
                        <Form.Control placeholder="new todo, here!!!" autoFocus ref={newTitleRef}/>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={() => saveClick(newTdRef.current.value, newTitleRef.current.value)}>
                        Save
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* filters */}
            <div className='todo-filters-container'>
                <div className="form-check form-switch">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="switchCheckChecked"
                        checked={onlyWaiting}
                        onChange={(e) => setOnlyWaiting(e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="switchCheckChecked">
                        Show only waiting
                    </label>
                </div>

                <select
                    className="form-select"
                    aria-label="Items per page"
                    value={itemsPerPage}
                    style={{ width: '200px' }}
                    onChange={(e) => setItemsPerPage(Number(e.target.value))}
                >
                    <option value={5}>5 items per page</option>
                    <option value={10}>10 items per page</option>
                    <option value={50}>50 items per page</option>
                    <option value={100}>100 items per page</option>
                </select>
            </div>

            {/* table */}
            <table className="table table-bordered table-striped mt-3">
                <thead className='table-dark'>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th style={{ textAlign: 'right' }}>
                            <div className="d-flex align-items-center justify-content-end gap-2">
                                <span>Completed</span>
                                <button
                                    className="btn btn-primary btn-sm add-btn"
                                    title="Add new todo"
                                    onClick={handleShow}
                                >
                                    +
                                </button>
                            </div>
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {todos.length > 0 ? (
                        todos.map(todo => (
                            <tr key={todo.id}>
                                <td><span className='badge bg-secondary'>{todo.id}</span></td>
                                <td style={{ textAlign: 'left' }}>{todo.title}</td>
                                <td style={{ textAlign: 'right' }}>
                                    <span
                                        className={'badge ' + (todo.completed ? 'bg-success' : 'bg-warning')}
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => toggleTodo(todo.id)}
                                    >
                                        {todo.completed ? "done" : "waiting"}
                                        &nbsp;
                                        <span className={'bi ' + (todo.completed ? 'bi-check' : 'bi-clock')}></span>
                                    </span>

                                    <button
                                        className='btn btn-danger ms-2'
                                        onClick={() => deleteTodo(todo.id)}
                                    >
                                        <span className='bi bi-trash'></span>
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" style={{ textAlign: 'center', color: '#999' }}>
                                No todos found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* pagination controls */}
            <div className="mt-3">
                <button
                    className='btn btn-outline-primary todo-space'
                    onClick={() => setCurPage(1)}
                    disabled={curPage === 1}
                >
                    First
                </button>
                <button
                    className='btn btn-outline-primary todo-space'
                    onClick={() => setCurPage(p => Math.max(1, p - 1))}
                    disabled={curPage === 1}
                >
                    Previous
                </button>
                <span className='todo-space'>{curPage} / {numPages}</span>
                <button
                    className='btn btn-outline-primary todo-space'
                    onClick={() => setCurPage(p => Math.min(numPages, p + 1))}
                    disabled={curPage === numPages}
                >
                    Next
                </button>
                <button
                    className='btn btn-outline-primary todo-space'
                    onClick={() => setCurPage(numPages)}
                    disabled={curPage === numPages}
                >
                    Last
                </button>
            </div>
        </div>
    )
}

export default Todos
