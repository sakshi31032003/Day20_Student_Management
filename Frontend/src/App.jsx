
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [message, setMessage] = useState('')
  const [editId, setEditId] = useState(null)

  // Get Student Records
  const fetchStudents = () => {
    fetch('http://127.0.0.1:8000/api/students/')
      .then((response) => response.json())
      .then((data) => setStudents(data))
      .catch((error) => console.log(error))
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  // Add New Student
  const addStudent = (e) => {
    e.preventDefault()
    setMessage('')

    fetch('http://127.0.0.1:8000/api/students/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, course }),
    })
      .then(async (response) => {
        const data = await response.json()
        if (!response.ok) throw new Error(JSON.stringify(data))
        return data
      })
      .then(() => {
        setMessage('Student added successfully!')
        clearForm()
        fetchStudents()
      })
      .catch((error) => {
        setMessage('Error: ' + error.message)
      })
  }

  // Edit Student
  const editStudent = (student) => {
    setEditId(student.id)
    setName(student.name)
    setEmail(student.email)
    setCourse(student.course)
    setMessage('Editing student ID: ' + student.id)
  }

  // Update Student
  const updateStudent = (e) => {
    e.preventDefault()
    setMessage('')

    fetch(`http://127.0.0.1:8000/api/students/${editId}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, course }),
    })
      .then(async (response) => {
        const data = await response.json()
        if (!response.ok) throw new Error(JSON.stringify(data))
        return data
      })
      .then(() => {
        setMessage('Student updated successfully!')
        clearForm()
        fetchStudents()
      })
      .catch((error) => {
        setMessage('Update Error: ' + error.message)
      })
  }

  // Delete Student
  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (!confirmDelete) {
      return
    }

    fetch(`http://127.0.0.1:8000/api/students/${id}/`, {
      method: 'DELETE',
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to delete student')
        }

        setMessage('Student deleted successfully!')

        if (editId === id) {
          clearForm()
        }

        fetchStudents()
      })
      .catch((error) => {
        setMessage('Delete Error: ' + error.message)
      })
  }

  // Clear Form
  const clearForm = () => {
    setName('')
    setEmail('')
    setCourse('')
    setEditId(null)
  }

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <h2>{editId ? 'Update Student Details' : 'Add New Student'}</h2>

      <form onSubmit={editId ? updateStudent : addStudent}>
        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter Student Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          {editId ? 'Update Student' : 'Add Student'}
        </button>

        {editId && (
          <button
            type="button"
            onClick={() => {
              clearForm()
              setMessage('Edit cancelled.')
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <p>{message}</p>

      <h2>Student Records</h2>

      {students.length === 0 ? (
        <p>No student records found.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => editStudent(student)}
                  >
                    Edit
                  </button>

                  {' '}

                  <button
                    type="button"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App

