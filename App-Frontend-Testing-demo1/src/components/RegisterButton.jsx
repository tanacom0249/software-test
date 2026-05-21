import { useState } from "react";

export default function RegisterButton() {
  const [status, setStatus] = useState("ยังไม่ได้ลงทะเบียน");

  return (
    <div>
      <p data-testid="status-text">{status}</p>
      <button onClick={() => setStatus("ลงทะเบียนสำเร็จแล้ว!")}>
        กดลงทะเบียน
      </button>
    </div>
  );
}
