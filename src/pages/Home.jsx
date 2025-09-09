import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading users...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-6 text-center">Users</h1>
      <ul className="grid md:grid-cols-2 gap-6">
        {users.map((user) => (
          <li key={user.id} className="p-5 bg-blue-100 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <Link
              to={`/user/${user.id}`}
              className="inline-block mt-3 text-blue-600 font-medium hover:underline"
            >
              View Profile →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
