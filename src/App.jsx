import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = e.target[0].value;
    const name = e.target[1].value;
    const email = e.target[2].value;
    if(id) {
      fetch('http://localhost:8080/api/users/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id, name, email })
      })
    } else {
      fetch('http://localhost:8080/api/users/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email })
      })
    }

    e.target[0].value = '';
    e.target[1].value = '';
    e.target[2].value = '';
    setTimeout(() => {
      fetchAllUsers();
    }, 500);
  }

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/api/users/delete/${id}`, {
      method: 'DELETE'
    })
    setTimeout(() => {
      fetchAllUsers();
    }, 500);
  }

  const fillForm = (user) => {
    const form = document.querySelector('form');
    form[0].value = user.id;
    form[1].value = user.name;
    form[2].value = user.email;
  }

  const fetchAllUsers = () => {
    fetch('http://localhost:8080/api/users/all', {
      method: 'GET'
    })
      .then(response => response.json())
      .then(data => {
        setUsers(data);
      });
    }

  useEffect(() => {
    fetchAllUsers();
  }, [])

  return (
    <>
    <form onSubmit={handleSubmit}>
      <input type="hidden" name="id" />
      <input type="text" placeholder='Name' />
      <input type="email" placeholder='Email' />
      <button type='submit'>Submit</button>
    </form>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>
              <button onClick={() => fillForm(user)}>Edit</button>
              <button onClick={() => handleDelete(user.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </>
  )
}

export default App
