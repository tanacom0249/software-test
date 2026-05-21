import { describe, it, expect } from "vitest";
import { validateRegister, generateToken } from "../auth.service";

describe("Auth Service", () => {
  // ข้อที่ 1: ตรวจสอบอีเมลที่ผิดพลาด
  it("should return false if email is invalid", () => {
    const result = validateRegister("", "123456");

    expect(result).toEqual({
      status: false,
      message: "Invalid email",
    });
  });

  // ข้อที่ 2: ตรวจสอบรหัสผ่านที่สั้นเกินไป
  it("should reject short password", () => {
    const result = validateRegister("test@mail.com", "1234");

    expect(result).toHaveProperty("status", false);
  });

  // ข้อที่ 3: ตรวจสอบการสร้าง Token
  it("should generate token that contains session-token", () => {
    const token = generateToken("user123");

    expect(token).toContain("session-token");
  });

  
});
