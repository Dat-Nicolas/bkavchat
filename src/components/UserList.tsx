import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { USERS } from "../data/users";

export default function UserList({ selectedId }: { selectedId: string | null }) {
  const navigate = useNavigate();
  const location = useLocation();

  const go = (id: string) => {
    // Điều hướng: nếu đang ở /home hoặc /:id đều ok
    if (location.pathname.startsWith("/home")) navigate(`/home/${id}`);
    else navigate(`/${id}`);
  };

  return (
    <div>
      <div style={{ padding: 12, fontWeight: 600 }}>Users</div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {USERS.map((u) => (
          <li key={u.id}>
            <button
              onClick={() => go(u.id)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "10px 12px",
                background: selectedId === u.id ? "#f0f6ff" : "transparent",
                border: "none",
                cursor: "pointer",
              }}
            >
              {u.name}
            </button>
          </li>
        ))}
      </ul>

      <div style={{ padding: 12, fontSize: 12, color: "#888" }}>
        ✅ Click tên → URL đổi theo <code>/:id</code>  
        🔄 Reload trang → state reset → **mất chat**
      </div>
    </div>
  );
}
