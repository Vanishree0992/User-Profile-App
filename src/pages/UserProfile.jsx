import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading user profile...</p>;
  }

  if (!user || !user.id) {
    return <p className="text-center mt-10 text-red-500">User not found.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">{user.name}</h1>
      <p className="text-gray-700"><strong>Email:</strong> {user.email}</p>
      <p className="text-gray-700"><strong>Phone:</strong> {user.phone}</p>
      <p className="text-gray-700"><strong>Website:</strong> {user.website}</p>
      <p className="text-gray-700"><strong>Company:</strong> {user.company?.name}</p>
      <p className="text-gray-700"><strong>City:</strong> {user.address?.city}</p>

      <Link
        to="/"
        className="inline-block mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        ← Back to Users
      </Link>
    </div>
  );
}
