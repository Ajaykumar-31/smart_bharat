import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Chat from "./pages/chat";
import Complaint from "./pages/complaint";
import Track from "./pages/track";
import Schemes from "./pages/schemes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Login Page */}
        <Route path="/" element={<Login />} />

        {/* Authenticated Dashboard Pages with Sidebar & Navbar layout */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/complaint" element={<Complaint />} />
          <Route path="/track" element={<Track />} />
          <Route path="/schemes" element={<Schemes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;