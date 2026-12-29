"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearEditorSession,
  getEditorPassword,
  requireEditor,
  setEditorSession,
  verifyEditorPassword,
} from "@/lib/editor-auth";
import {
  isEditorPageId,
  saveCommunication,
  saveEditorPage,
} from "@/lib/editor-documents";

export type EditorLoginState = {
  error?: string;
};

export async function loginEditor(
  _prev: EditorLoginState,
  formData: FormData,
): Promise<EditorLoginState> {
  if (!getEditorPassword()) {
    return {
      error: "Édition non configurée : définissez EDITOR_PASSWORD.",
    };
  }
  const password = String(formData.get("password") ?? "");
  if (!verifyEditorPassword(password)) {
    return { error: "Mot de passe incorrect." };
  }
  await setEditorSession();
  redirect("/edition");
}

export async function logoutEditor(): Promise<void> {
  await clearEditorSession();
  redirect("/edition");
}

function refreshSite(): void {
  revalidatePath("/", "layout");
}

export async function saveEditorSection(formData: FormData): Promise<void> {
  await requireEditor();
  const section = String(formData.get("section") ?? "");
  if (!isEditorPageId(section) || section === "communications") {
    throw new Error("Page inconnue.");
  }
  saveEditorPage(section, formData);
  refreshSite();
  redirect(`/edition/${section}?enregistre=1`);
}

export async function saveEditorCommunication(formData: FormData): Promise<void> {
  await requireEditor();
  const slug = String(formData.get("slug") ?? "");
  saveCommunication(slug, formData);
  refreshSite();
  redirect(`/edition/communications/${slug}?enregistre=1`);
}
