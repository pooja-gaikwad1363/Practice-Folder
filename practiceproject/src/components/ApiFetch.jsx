import React, { useEffect, useState } from "react";

export default function ApiFetch() {
  const [data, setData] = useState([]);
  const [url, setUrl] = useState("https://jsonplaceholder.typicode.com/todos/");
  const [loading, setLoading] = useState(false);

let fetchData = async () => {
  setLoading(true);

  try {
    const response = await fetch(url);
    const finalRes = await response.json();
    setData(finalRes);
  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchData();
}, [url]);

  return (
    <div className="max-w-[1320px] mx-auto">
      <div className="m-3 flex gap-4">
        <button
          onClick={() =>
            setUrl("https://jsonplaceholder.typicode.com/todos?completed=true")
          }
          className="py-2 px-4 bg-blue-500 text-white rounded"
        >
          Completed
        </button>

        <button
          onClick={() =>
            setUrl("https://jsonplaceholder.typicode.com/todos?completed=false")
          }
          className="py-2 px-4 bg-red-500 text-white rounded"
        >
          Incompleted
        </button>
        <button
          onClick={() =>
            setUrl("https://jsonplaceholder.typicode.com/todos/")
          }
          className="py-2 px-4 bg-gray-500 text-white rounded"
        >
          All
        </button>
      </div>

      {data.map((item, index) => {
        return (
          <div
            key={item.id}
            className="flex flex-col gap-4 my-4 p-4 border border-gray-300 rounded-lg shadow-md"
          >
            {loading && <p>Loading...</p>}
            <h2 className="text-xl font-bold">Task {index + 1}</h2>
            <p className="text-gray-700">Title: {item.title}</p>
            {item.completed ? (
              <button className="text-white bg-green-500 w-64">
                Completed
              </button>
            ) : (
              <button className="text-white bg-red-500 w-64">
                Incompleted
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
