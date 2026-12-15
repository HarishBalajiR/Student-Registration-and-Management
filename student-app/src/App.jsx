import { useState } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState({ name: '', email: '', age: '', course: '' })
  const [editId, setEditId] = useState(null)
  const [search, setSearch] = useState('')
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email is invalid'
    if (!form.age || form.age < 1) newErrors.age = 'Valid age is required'
    if (!form.course.trim()) newErrors.course = 'Course is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    if (editId) {
      setStudents(students.map(s => s.id === editId ? { ...form, id: editId } : s))
      setEditId(null)
    } else {
      setStudents([...students, { ...form, id: Date.now() }])
    }

    setForm({ name: '', email: '', age: '', course: '' })
    setErrors({})
  }

  const handleDelete = (id) => {
    setStudents(students.filter(s => s.id !== id))
  }

  const handleEdit = (student) => {
    setForm({ name: student.name, email: student.email, age: student.age, course: student.course })
    setEditId(student.id)
  }

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.course.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <h1>Student Registration & Management</h1>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <input
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
          {errors.age && <span className="error">{errors.age}</span>}
        </div>

        <div className="form-group">
          <input
            type="text"
            placeholder="Course"
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
          />
          {errors.course && <span className="error">{errors.course}</span>}
        </div>

        <button type="submit">{editId ? 'Update' : 'Register'} Student</button>
      </form>

      <div className="search">
        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="students">
        <h2>Students ({filteredStudents.length})</h2>
        {filteredStudents.length === 0 ? (
          <p>No students registered yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.age}</td>
                  <td>{student.course}</td>
                  <td>
                    <button onClick={() => handleEdit(student)} className="edit">Edit</button>
                    <button onClick={() => handleDelete(student.id)} className="delete">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default App
