import { describe, test, expect, vi } from "vitest";
import { isAdmin } from "../user.service.js";
import prisma from "../../lib/prisma.js";

vi.mock("../../lib/prisma.js", () => ({
    default: {
    user: {
      findUnique: vi.fn(),
    },
  },
}));

describe("ระบบเช็คสิทธิ์ Admin", () => {

    test("ควรคืนค่า true ถ้า User เป็น ADMIN", async () => {
        prisma.user.findUnique.mockResolvedValue({ id: 1, role: "ADMIN" });

        const userId = 1;
        const result = await isAdmin(userId);
        expect(result).toBe(true);
    });

    test("ควรคืนค่า false ถ้าหา User ไม่เจอ", async () => {
         prisma.user.findUnique.mockResolvedValue(null);

         const result = await isAdmin(99);
         expect(result).toBe(false);
    });

    test("ควรคืนค่า false ถ้า User เป็น USER", async () =>{
        prisma.user.findUnique.mockResolvedValue({ id: 1, role: "USER" });

        const result = await isAdmin(1);
        expect(result).toBe(false);
    })
});


