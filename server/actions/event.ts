"use server";

import { db } from "@/drizzle/db";
import { EventTable } from "@/drizzle/schema";
import { EventFormValues, eventFormSchema } from "@/schema/events";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import "use-server";
import z from "zod";

export async function createEvent(unsafeData: EventFormValues) {
  const { userId } = await auth();
  const { success, data } = eventFormSchema.safeParse(unsafeData);

  if (!success || userId == null) {
    return { error: true };
  }
  await db.insert(EventTable).values({ ...data, clerkUserId: userId });

  redirect("/events");
}
