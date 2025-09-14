import Prisma from "../config/prisma";

const findById = async (id: number) => {
  try {
    const user = await Prisma.user.findUnique({ where: { id } });
    if (!user) {
      return false;
    }

    return true;
  } catch (error) {
    return { status: 500, data: { message: "Internal server error" } };
  }
}

const userService = { findById };

export default userService;