"use client";

import { useState } from "react";
import { Button } from "../Button/Button";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [message, setMessage] = useState(label);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("복사했어요");
    } catch {
      setMessage("직접 복사해 주세요");
    }
  }

  return (
    <Button variant="secondary" size="sm" onClick={copy}>
      <span aria-live="polite">{message}</span>
    </Button>
  );
}
