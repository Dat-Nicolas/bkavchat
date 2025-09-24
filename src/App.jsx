import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import UserList from "./components/UserList";
import ChatView from "./components/ChatView";

function Layout() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", height: "100vh" }}>
      <aside style={{ borderRight: "1px solid #eee" }}>
        <UserList />
      </aside>
      <main>
        <Routes>
          <Route path=":id" element={<ChatView />} />
          <Route path="" element={<div style={{ padding: 20 }}>Chọn user để chat</div>} />
        </Routes>
      </main>
    </div>
  );
}

function RedirectOnReload() {
  const location = useLocation();
  const navigator = useNavigate()

  useEffect(() => {
    if (location.pathname.startsWith("/")) {
      navigator("/")
    }
  }, []);

  return null;
}

export default function App() {
  return (
    <>
      <RedirectOnReload />
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home/*" element={<Layout />} />
        <Route path="*" element={<div>404</div>} />
      </Routes>
    </>
  );
}
