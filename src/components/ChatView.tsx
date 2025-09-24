import { useParams } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { USERS } from "../data/users";

type Msg = { id: string; text: string; me: boolean };

export default function ChatView() {
  const { id } = useParams();                // 👈 lấy id từ URL
  const target = useMemo(() => USERS.find(u => u.id === id), [id]);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    // mỗi khi đổi id → reset chat
    setMessages([]);
    setText("");
  }, [id]);

  if (!target) return <div style={{padding:20}}>Không tìm thấy user.</div>;

  const send = () => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, {id: crypto.randomUUID(), text, me:true}]);
    setText("");
  };

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>
      <header style={{borderBottom:"1px solid #eee", padding:10}}>
        Chat với <b>{target.name}</b>
      </header>
      <div style={{flex:1, overflowY:"auto", padding:10}}>
        {messages.map(m => (
          <div key={m.id} style={{textAlign: m.me?"right":"left"}}>{m.text}</div>
        ))}
      </div>
      <footer style={{padding:10, borderTop:"1px solid #eee"}}>
        <input
          value={text}
          onChange={e=>setText(e.target.value)}
          onKeyDown={e=>e.key==="Enter" && send()}
        />
        <button onClick={send}>Gửi</button>
      </footer>
    </div>
  );
}
