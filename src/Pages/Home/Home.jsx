import React, { useState, useEffect } from 'react';
import './Home.css';

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();
      setUsers(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching users:', error);
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>User Directory</h1>
        <p>Fetched from JSONPlaceholder API</p>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="users-grid">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p className="email">{user.email}</p>
              <p className="company">{user.company.name}</p>
              <p className="city">{user.address.city}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}