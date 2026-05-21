import prisma from "../lib/prisma.js";

export const isAdmin = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) return false;
  return user.role === "ADMIN";
};
