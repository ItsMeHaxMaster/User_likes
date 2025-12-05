import { useState, useEffect } from "react";
import "./App.css";
import Card from "./components/Card";
import axios from "axios";

function App() {
  let backendUrl = "https://randomuser.me/api/?results=10";
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        let results = await axios.get(backendUrl);
        setUsers(results.data.results);
        console.log(results.data.results);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    }
    fetchUsers();
  }, [backendUrl]);

  return (
    <>
      <h1>Users list</h1>
      {users.map((user, index) => (
        <Card
          key={index}
          name={user.name}
          email={user.email}
          picture={user.picture}
        />
      ))}
    </>
  );
}

export default App;
