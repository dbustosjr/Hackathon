"use server";

import { redirect } from "next/navigation";
import { addBlankLine, draftFromForm, removeLine, saveLines } from "@/lib/store";

function deskError(message: string): never {
  redirect(`/?error=${encodeURIComponent(message)}`);
}

export async function updateDraft(formData: FormData): Promise<void> {
  const intent = String(formData.get("intent") ?? "save");

  if (intent === "add") {
    await addBlankLine();
    redirect("/");
  }

  if (intent.startsWith("remove:")) {
    await removeLine(intent.slice("remove:".length));
    redirect("/");
  }

  const parsed = draftFromForm(formData);
  if ("error" in parsed) deskError(parsed.error);
  await saveLines(parsed.lines);
  redirect("/?saved=1");
}
