import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import MeuPerfil from "./pages/MeuPerfil";
import OutrosPerfis from "./pages/OutrosPerfis";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<MeuPerfil />} />
        <Route path="/outros" element={<OutrosPerfis />} />
      </Routes>
    </>
  );
}
