import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import MainArea from "./components/MainArea";
import "./App.css";

function App() {
  const [activeChannel, setActiveChannel] = useState("Introductions");

  return (
    <div className="app">
      <Dashboard setActiveChannel={setActiveChannel} />
      <MainArea activeChannel={activeChannel} />
    </div>
  );
}

export default App;
