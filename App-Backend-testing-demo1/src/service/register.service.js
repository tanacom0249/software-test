import prisma from "../lib/prisma.js";

export async function register(email, password) {
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("USER_ALREADY_EXISTS");
  }

  return await prisma.user.create({
    data: { email, password },
  });
}
