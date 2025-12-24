"use client";

import { Copy, CopyCheck, CopyX } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

type CopyState = "idle" | "copied" | "error";

export function CopyEventButton({
  eventId,
  clerkUserId,
  variant = "outline",
}: {
  eventId: string;
  clerkUserId: string;
  variant?: "outline" | "default";
}) {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const CopyIcon = getCopyIcon(copyState);
  return (
    <Button variant={variant}>
      <CopyIcon className="size-4 mr-2" />
    </Button>
  );
}

function getCopyIcon(copyState: CopyState) {
  switch (copyState) {
    case "idle":
      return Copy;
    case "copied":
      return CopyCheck;
    case "error":
      return CopyX;
  }
}
