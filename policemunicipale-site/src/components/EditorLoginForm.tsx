"use client";

import { useActionState } from "react";
import { loginEditor, type EditorLoginState } from "@/app/edition/actions";

const initial: EditorLoginState = {};

export function EditorLoginForm() {
  const [state, action, pending] = useActionState(loginEditor, initial);

  return (
    <form className="members-form" action={action}>
      <label className="members-form__label" htmlFor="editor-password">
        Mot de passe
      </label>
      <input
        id="editor-password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        className="members-form__input"
        disabled={pending}
      />
      {state.error ? (
        <p className="members-form__error" role="alert">
          {state.error}
        </p>
      ) : null}
      <button type="submit" className="btn btn--solid" disabled={pending}>
        {pending ? "Vérification…" : "Ouvrir l’éditeur"}
      </button>
    </form>
  );
}
