import React, { useState, useEffect } from "react";

function UserProfile() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null); // Reset error state before retrying
        const response = await fetch("https://api.example.com/user");

        // Fetch doesn't throw on 404/500, so we must check manually
        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message || "An unexpected error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <div className="error-alert">Error: {error}</div>;

  return <div>Welcome, {data?.name}</div>;
}
export default UserProfile;
