import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EventForm } from "@/components/forms/EventForm";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/drizzle/db";
import { notFound } from "next/navigation";

export default async function EditEventPage({
  params,
}: {
  params: { eventId: string };
}) {
  const { userId, redirectToSignIn } = await auth();

  if (userId == null) return redirectToSignIn();
  console.log("EDIT PAGE HIT", new Date().toISOString());

  const eventId = params.eventId;

  if (!eventId) {
    return <pre>Param missing. params: {JSON.stringify(params, null, 2)}</pre>;
  }

  const event = await db.query.EventTable.findFirst({
    where: ({ id, clerkUserId }, { and, eq }) =>
      and(eq(clerkUserId, userId), eq(id, eventId)),
  });

  if (!event) {
    return <h1>no</h1>;
  }

  function eventToFormDefaults({
    event,
  }: {
    event: {
      id: string;
      name: string;
      description: string | null;
      isActive: boolean;
      durationInMinutes: number;
      clerkUserId: string;
      createdAt: Date;
      updatedAt: Date;
    };
  }) {
    return {
      id: event.id,
      name: event.name ?? "",
      description: event.description ?? "",
      isActive: event.isActive ?? true,
      durationInMinutes: String(event.durationInMinutes ?? 30),
    };
  }
  console.log("event", event);
  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-3xl lg:text-4xl xl:text-5xl font-bold">
          Edit Event
        </CardTitle>
      </CardHeader>
      <CardContent>
        <EventForm event={eventToFormDefaults({ event })} />
      </CardContent>
    </Card>
  );
}
