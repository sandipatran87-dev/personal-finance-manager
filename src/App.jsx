
import { Routes, Route } from "react-router-dom";
import Login from "./Login";

import Dash from "./Dash";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Dash/>} />
    </Routes>
  );
}
