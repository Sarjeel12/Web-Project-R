import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <p> Loading...</p>;

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}
export default UserDetail;
