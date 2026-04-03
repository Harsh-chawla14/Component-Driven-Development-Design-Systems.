import React from "react";
import "./App.css";

import Button from "./components/Button";
import Card from "./components/Card";
import Input from "./components/Input";
import Counter from "./components/Counter";
import Form from "./components/Form";
import FetchData from "./components/FetchData";

function App() {
  return (
    <div className="App">
      <h1>Testing Suite Project</h1>

      {/* Basic Components */}
      <Button 
  text="Click Me" 
  onClick={() => alert("Button Clicked!")} 
/>
      <Card title="This is a Card Component" />
      <Input placeholder="Type something..." />

      {/* Interaction Testing Components */}
      <h2>Counter Test</h2>
      <Counter />

      <h2>Form Test</h2>
      <Form />

      {/* API Mocking */}
      <h2>Fetch Data</h2>
      <FetchData />
    </div>
  );
}

export default App;