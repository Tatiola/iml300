import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { rooms } from "@/data/rooms";
import { StruggleBox } from "@/components/StruggleBox";

export const Route = createFileRoute("/rooms/$roomId")({
  loader: ({ params }) => {
    const room = rooms.find((r) => r.id === params.roomId);
    if (!room) throw notFound();
    return room;
  },
  head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.floor} — McCarthy` : "Room — McCarthy" }] }),
  component: RoomPage,
  notFoundComponent: () => <Shell text="this room doesn't exist" />,
  errorComponent: () => <Shell text="the door is stuck. try again." />,
});

const LAMPS = [
  ["18%", "22%"], ["82%", "28%"], ["14%", "78%"], ["86%", "80%"], ["50%", "12%"],
  ["28%", "55%"], ["74%", "60%"], ["60%", "88%"], ["38%", "18%"], ["90%", "50%"],
];

function lampFor(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return LAMPS[h % LAMPS.length]!;
}

function Shell({ text, id = "" }: { text: string; id?: string }) {
    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center font-serif text-[#1f1f7a]">

            <Link
                to="/"
                className="block cursor-pointer transition-transform duration-500 hover:scale-105"
            >
                {text.split("\n").filter((l) => l.trim()).map((line, i) => (
                    <p
                        key={i}
                        className="room-line"
                        style={{
                            animationDelay: `${i * 2}s`,
                            marginBottom: "30px",
                            fontSize: "20px"
                        }}
                    >
                        {line}
                    </p>
                ))}
            </Link>

            {id === "f5-tower" && <StruggleBox />}

        </main>
    );
}

function RoomPage() {
  const room = Route.useLoaderData();
  return <Shell text={room.text} id={room.id} />;
}
