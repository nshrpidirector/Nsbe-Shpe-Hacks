import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/prizes")({
  component: PrizesPage,
  head: () => ({
    meta: [
      { title: "Prizes - NSBE x SHPE Hackathon at RPI" },
      {
        name: "description",
        content:
          "Explore podium prizes, category awards, and check-in gift card raffles at the NSBE x SHPE Hackathon at RPI.",
      },
    ],
  }),
});

const podium = [
  {
    place: "1st",
    prize: "$1,000",
    color: "bg-primary text-primary-foreground",
  },
  {
    place: "2nd",
    prize: "$700",
    color: "bg-cyan text-background",
  },
  {
    place: "3rd",
    prize: "$500",
    color: "bg-amber text-accent-foreground",
  },
];

const tracks = [
  {
    name: "Best Social Impact",
    prize: "$300",
    desc: "Tech that makes communities stronger.",
  },
  {
    name: "Best Hardware Hack",
    prize: "$300",
    desc: "Bring your ideas into the physical world.",
  },
  {
    name: "Best Game / Interactive Experience",
    prize: "$300",
    desc: "Create a game or experience that invites people to play and explore.",
  },
  {
    name: "Best Mobile App",
    prize: "$300",
    desc: "Build a standout experience for mobile devices.",
  },
  {
    name: "Best High School Hack",
    prize: "$350",
    desc: "Celebrating projects built by high school hackers.",
  },
  {
    name: "Best Solo Hack",
    prize: "Physical prize + $150",
    desc: "Recognizing a standout project built by one hacker.",
  },
];

function PrizesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <p className="font-mono text-sm text-amber mb-3">
        &gt; prize_pool.exe
      </p>
      <h1 className="text-4xl md:text-5xl font-bold">Prizes</h1>

      <div className="mt-12 grid md:grid-cols-3 gap-6">
        {podium.map((p) => (
          <div key={p.place} className={`rounded-2xl p-8 ${p.color}`}>
            <div className="text-sm font-semibold opacity-80">
              Overall Placement
            </div>
            <div className="text-5xl font-bold mt-2">{p.place}</div>
            <div className="mt-4 text-3xl font-bold">{p.prize}</div>
          </div>
        ))}
      </div>

      <h2 className="mt-16 text-2xl font-bold">Category Awards</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
        All eligible project submissions are automatically considered for 1st,
        2nd, and 3rd place. To enter a category award, select the corresponding
        prize track when submitting your project on Devpost. Choose each track
        you want your project to be considered for.
      </p>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tracks.map((t) => (
          <div
            key={t.name}
            className="rounded-xl border border-border bg-card p-6 hover:border-cyan/50 transition"
          >
            <div className="font-semibold">{t.name}</div>
            <div className="text-sm text-amber mt-1">{t.prize}</div>
            <p className="text-sm text-muted-foreground mt-3">{t.desc}</p>
          </div>
        ))}
      </div>

      <section className="mt-12 rounded-2xl border border-amber/40 bg-card p-6 md:p-8">
        <p className="font-mono text-sm text-amber">&gt; check_in.bonus</p>
        <h2 className="mt-3 text-2xl font-bold">Check-In Gift Card Raffle</h2>
        <p className="mt-3 text-muted-foreground">
          Check in at the event for a chance to win gift cards in our raffle.
        </p>
      </section>
    </div>
  );
}
