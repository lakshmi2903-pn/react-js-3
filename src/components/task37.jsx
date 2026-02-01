import React, { useState, useEffect } from "react";

function DataFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true); // Initialized to true

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://api.example.com/data");
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); // Finished loading regardless of success/error
      }
    };
    fetchData();
  }, []);

  // Conditional rendering based on loading state
  if (loading) return <p>Loading data, please wait...</p>;

  return <div>{JSON.stringify(data)}</div>;
}
export default DataFetcher;
