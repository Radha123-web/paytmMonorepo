"use server";

import prisma from "@repo/db/client";
import { authOptions } from "../auth";
import { getServerSession } from "next-auth";

export async function createOnRampTransaction(amount: number, provider: string) {
  const session = await getServerSession(authOptions);
  const token = Math.random().toString();
  const userId = session?.user?.id;

  if (!userId) {
    return {
      message: "user not logged in",
    };
  }

  await prisma.onRampTransaction.create({
    data: {
      userId: Number(userId),
      amount:amount*100,
      status: "Processing",
      startTime: new Date(),
      provider,
      token,
    },
  });

  return {
    message: "On ramp transaction added",
  };
}
