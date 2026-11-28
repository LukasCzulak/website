import { Routes, Route, Navigate } from "react-router-dom";

import "./App.css";

import { HomePage } from "./pages/HomePage";
import { DevLog } from "./pages/DevLog";
import { Game } from "./pages/Game";
import { BigInt } from "./pages/BigInt";
import { Wichteln } from "./wichteln/mainwichteln";
import { Shop } from "./shop/mainshop";

function App() {

  return (
    <Routes>
      <Route path="/home" element={<HomePage />} />
      <Route path="/devlog" element={<DevLog />} />
      <Route path="/game" element={<Game />} />
      <Route path="/bigint" element={<BigInt />} />
      <Route path="/wichteln" element={<Wichteln />} />
      <Route path="/redstun" element={<Shop />} />
      <Route path="/" element={<Navigate to="/home" />} />
    </Routes>
  );
}

export default App;
