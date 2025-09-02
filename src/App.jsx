import "./App.css";
import { Routes, Route } from "react-router-dom";
import NationalIdList from "./pages/NationalIdList";
import NationalIdList1 from "./pages/NationalIdList1";
import NationalIdForm from "./pages/NationalIdForm";
function App() {
  return (
    <Routes>
      <Route path="/" element={<NationalIdList />} />
      <Route path="/add" element={<NationalIdForm />} />
      <Route path="/edit/:id" element={<NationalIdForm />} />
    </Routes>
  );
}

export default App;
