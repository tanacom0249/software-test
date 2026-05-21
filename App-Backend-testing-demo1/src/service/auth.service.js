export function validateRegister(email, password) {
  // 1. อีเมลต้องห้ามว่าง และต้องมีเครื่องหมาย @
  if (!email || !email.includes("@")) {
    return { status: false, message: "Invalid email" };
  }

  // 2. รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร
  if (!password || password.length < 6) {
    return { status: false, message: "Password too short" };
  }

  return { status: true, message: "Success" };
}

export function generateToken(userId) {
  // จำลองการสร้าง Token (ในที่นี้แค่คืนค่า String ง่ายๆ)
  return `session-token-${userId}-${Date.now()}`;
}

