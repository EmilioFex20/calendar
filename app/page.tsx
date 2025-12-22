import { Button } from "@/components/ui/button";
import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();
  if (userId != null) {
    redirect("/events");
  }
  return (
    <div className="flex flex-col gap-10 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold">Calendar</h1>
      <div className="flex gap-4">
        <div className="p-4 bg-black text-white rounded-xl">
          <SignInButton />
        </div>
        <div className="p-4 bg-black text-white rounded-xl">
          <SignUpButton />
        </div>
      </div>
    </div>
  );
}
