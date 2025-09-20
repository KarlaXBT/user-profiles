import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UserPage from "./pages/UserPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:username" element={<UserPage />} />
        <Route
          path="*"
          element={<h1 className="p-8 text-xl">404 Page Not Found</h1>}
        />
      </Routes>
    </>
  );
}

export default App;
