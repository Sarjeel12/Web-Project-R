import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../pages/Navbar";

function Home() {
  const [users, setUsers] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      
      <Navbar />

      <div className="p-5">
        <h1 className="text-2xl font-bold mb-4">Users</h1>

        {users.map((user) => (
          <div
            key={user.id}
            className="border p-3 mb-3 cursor-pointer"
            onClick={() => nav(`/UserDetail/${user.id}`)}
          >
            {user.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
