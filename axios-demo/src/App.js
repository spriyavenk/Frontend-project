import React, { useState } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");

  const getData = () => {
    axios.get("https://jsonplaceholder.typicode.com/posts/1")
      .then((res) => {
        setTitle(res.data.title);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div>
      <h2>Axios in React</h2>
      <button onClick={getData}>Get Data</button>
      <p>{title}</p>
    </div>
  );
}

export default App;
