import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type Note = { id: string; body: string };

export function StruggleBox() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");

  useEffect(() => {
    supabase
      .from("struggles")
      .select("id, body")
      .order("created_at", { ascending: false })
      .limit(100)
      .then(({ data }) => data && setNotes(data));
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = text.trim();
    if (!body) return;
    setStatus("saving");
    const { data, error } = await supabase.from("struggles").insert({ body }).select("id, body").single();
    if (error || !data) return setStatus("error");
    setNotes((n) => [data, ...n]);
    setText("");
    setStatus("idle");
  }

  return (
    <div className="relative mt-16 w-full max-w-md text-left">
      <form onSubmit={submit} className="space-y-3">
        <label htmlFor="struggle" className="block text-sm opacity-60">write it here. no names.</label>
        <textarea
          id="struggle"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={600}
          rows={3}
          className="w-full resize-none border-b border-current/30 bg-transparent p-1 text-base outline-hidden placeholder:opacity-40 focus:border-current/60"
          placeholder="what's weighing on you…"
        />
        <div className="flex items-center justify-between text-sm">
          <span className="opacity-50">{status === "error" ? "that didn't go through. try again." : ""}</span>
          <button type="submit" disabled={status === "saving" || !text.trim()} className="underline underline-offset-4 opacity-70 hover:opacity-100 disabled:opacity-30">
            {status === "saving" ? "leaving it…" : "leave it here"}
          </button>
        </div>
      </form>
      {notes.length > 0 && (
        <ul className="mt-12 space-y-8 text-center">
          {notes.map((n) => (
            <li key={n.id} className="whitespace-pre-line text-base leading-loose opacity-60">{n.body}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
