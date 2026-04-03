import React, { useEffect, useState } from "react";

const FetchData = () => {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((res) => res.json())
      .then((json) => setData(json.title))
      .catch(() => setData("Error"));
  }, []);

  return <div>{data ? data : "Loading..."}</div>;
};

export default FetchData;