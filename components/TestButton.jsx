"use client";

import { Button } from "@/components/ui/button";

export default function TestButton() {
  return <Button onClick={() => alert("Button clicked!")}>Hello</Button>;
}
