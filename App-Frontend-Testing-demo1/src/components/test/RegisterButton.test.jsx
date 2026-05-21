import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RegisterButton from "../RegisterButton";

test('เมื่อคลิกปุ่มแล้ว ข้อความสถานะต้องเปลี่ยนเป็น "ลงทะเบียนสำเร็จแล้ว!"', async () => {
  // 1. Render Component ขึ้นมาในระบบเทส
  render(<RegisterButton />);
  const user = userEvent.setup();

  // 2. ตรวจสอบสถานะเริ่มต้น (ก่อนกด)
  const status = screen.getByTestId("status-text");
  expect(status).toHaveTextContent("ยังไม่ได้ลงทะเบียน");

  // 3. จำลองพฤติกรรมผู้ใช้: ค้นหาปุ่มแล้ว "คลิก"
  const button = screen.getByRole("button", { name: /กดลงทะเบียน/i });
  await user.click(button);

  // 4. ตรวจสอบสถานะหลังกด (ต้องเปลี่ยนตาม Logic)
  expect(status).toHaveTextContent("ลงทะเบียนสำเร็จแล้ว!");
});
