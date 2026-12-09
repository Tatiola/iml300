import { createFileRoute, Link } from "@tanstack/react-router";
import drawing from "@/assets/mccarthy_drawing.png.asset.json";
import { rooms, IMG_W, IMG_H } from "@/data/rooms";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "McCarthy Dorm — Windows View" }, { name: "description", content: "Click a window to enter a room." }] }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-white px-4 py-10 font-serif text-[#1f1f7a]">
      <h1 className="sr-only">McCarthy Dorm</h1>
      <p className="text-center text-sm opacity-60">click a window</p>
      <div className="relative mx-auto mt-6 max-w-5xl">
<img src="/Mccarthy%20drawing%20copy.png"
     alt="Pen drawing of McCarthy Hall"
     className="block w-full"
     width={1920}
     height={1080} />        {rooms.map((r) => (
          <Link
            key={r.id}
            to="/rooms/$roomId"
            params={{ roomId: r.id }}
            aria-label={`${r.floor} window`}
            className="absolute rounded-sm transition-colors hover:bg-[#1f1f7a]/15 focus-visible:bg-[#1f1f7a]/15"
            style={{ left: `${(r.px[0] / IMG_W) * 100}%`, top: `${(r.px[1] / IMG_H) * 100}%`, width: `${(r.px[2] / IMG_W) * 100}%`, height: `${(r.px[3] / IMG_H) * 100}%` }}
          />
        ))}
      </div>
    </main>
  );
}
