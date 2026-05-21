import { describe, it, expect, vi, beforeEach } from "vitest";
import { register } from "../../service/register.service.js";
import prisma from "../../lib/prisma.js";

// mock prisma
vi.mock("../../lib/prisma.js", () => ({
  default: {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  },
}));

describe("register()", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("สมัครสมาชิกสำเร็จ", async () => {
    prisma.user.findUnique.mockResolvedValue(null);

    prisma.user.create.mockResolvedValue({
      id: 1,
      email: "test@mail.com",
      password: "1234",
      role: "User",
    });

    const result = await register("test@mail.com", "1234");

    // เช็คว่า create ถูกเรียก
    expect(prisma.user.create).toHaveBeenCalled();


    // เช็คผลลัพธ์
    expect(result).toHaveProperty("email", "test@mail.com");

    // เช็ค role ต้องเป็น User
    expect(result).toHaveProperty("role", "User");
  });

  it("สมัครซ้ำต้อง error", async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 1,
      email: "test@mail.com",
    });

    await expect(register("test@mail.com", "1234")).rejects.toThrow(
      "USER_ALREADY_EXISTS",
    );

    // ต้องไม่เรียก create
    expect(prisma.user.create).not.toHaveBeenCalled();
  });
});
