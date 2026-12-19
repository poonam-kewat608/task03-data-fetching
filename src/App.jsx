import { useEffect, useState } from 'react';
import './App.css';

function App() {
const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');
const [search, setSearch] = useState('');
const [retry, setRetry] = useState(0);

useEffect(() => {
const controller = new AbortController();

const getUsers = async () => {
  setLoading(true);
  setError('');

  try {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/users',
      { signal: controller.signal }
    );

    if (!response.ok) {
      throw new Error('Unable to fetch users');
    }

    const result = await response.json();
    setUsers(result);

  } catch (err) {
    if (err.name !== 'AbortError') {
      setError('Failed to load users. Please try again.');
    }
  } finally {
    if (!controller.signal.aborted) {
      setLoading(false);
    }
  }
};

getUsers();

return () => {
  controller.abort();
};

}, [retry]);

const filteredUsers = users.filter((user) =>
user.name.toLowerCase().includes(search.toLowerCase())
);

return (
<div className="app">

  <header className="header">
    <h2>👥 UserHub</h2>
    <span>React Application</span>
  </header>

  <main className="container">

    <div className="welcome">
      <h1>Discover Users</h1>
      <p>Find and explore user information</p>
    </div>

    <div className="dashboard">
      <div className="stats">
        <h2>{users.length}</h2>
        <p>Total Users</p>
      </div>

      <button
        onClick={() => setRetry((value) => value + 1)}
        disabled={loading}
      >
        ↻ Refresh
      </button>
    </div>

    <div className="search-box">
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
    </div>

    {loading && (
      <div className="message">
        <div className="loader"></div>
        <h2>Loading Users...</h2>
        <p>Please wait</p>
      </div>
    )}

    {error && (
      <div className="message">
        <h2>Oops! Something went wrong.</h2>
        <p>{error}</p>
        <button onClick={() => setRetry((value) => value + 1)}>
          Try Again
        </button>
      </div>
    )}

    {!loading && !error && filteredUsers.length === 0 && (
      <div className="message">
        <h2>No Users Found</h2>
        <p>Try another search.</p>
      </div>
    )}

    {!loading && !error && filteredUsers.length > 0 && (
      <div className="user-grid">
        {filteredUsers.map((user) => (
          <div className="user-card" key={user.id}>

            <div className="user-top">
              <div className="avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3>{user.name}</h3>
                <small>User #{user.id}</small>
              </div>
            </div>

            <div className="user-info">
  <p>📧 Email: {user.email}</p>

  <p>📍 City: {user.address.city}</p>

  <p>🏢 Company: {user.company.name}</p>

  <p>📞 Phone: {user.phone}</p>

  <p>🌐 Website: {user.website}</p>

  <p>
    🏠 Address: {user.address.street},
    {user.address.suite}, {user.address.city}
  </p>
</div>

          </div>
        ))}
      </div>
    )}

  </main>

  <footer>
    <p>© 2026 UserHub | Made with React</p>
  </footer>

</div>

);
}

export default App;