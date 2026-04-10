import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Home2 from "./Home2";
import "./App2.css"
function App1() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/Home2" element={<Home2 />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App1;