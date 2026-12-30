import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import RevealHeading from "../../components/RevealHeading";
import InfiniteMenu from "../../components/InfiniteMenu";
import TeamHero from "../../components/TeamHero";
import { FOUNDERS, ROSTER } from "../../data/site";
import FamilySection from "./FamilySection";
import styles from "./team.module.css";
import { shareCard } from "../../data/shareCard";

export const metadata: Metadata = {
  ...shareCard("team"),
  alternates: { canonical: "/team/" },
  title: "Team",
  description: "The people at Insights Marketers: founders and specialists you work with directly, no account manager in between.",
};


// Photo seeds are presentation-only, so they stay local here rather than
// living in the shared ROSTER data (see data/site.ts) -- one seed per seat,
// in the same order.
const PHOTO_SEEDS = [
  "wall-nived", "wall-nuhman", "wall-seat-04", "wall-seat-05", "wall-seat-06",
  "wall-seat-07", "wall-seat-08", "wall-seat-09", "wall-seat-10", "wall-seat-11", "wall-seat-12", "wall-seat-13",
];
// Real team photos in public/images/team/, one per seat index (the file name
// doubles as the display name). Seats 0-1 are the founders (names/roles come
// from ROSTER).
const TEAM_PHOTOS: Record<number, { photo: string; name?: string; role?: string }> = {
  0: { photo: "/images/team/nived.webp" },
  1: { photo: "/images/team/nuhman.webp" },
  2: { photo: "/images/team/lisni.webp", name: "Lisni", role: "Video Presenter" },
  3: { photo: "/images/team/jibin.webp", name: "Jibin", role: "Video Editor" },
  4: { photo: "/images/team/athul-krishna.webp", name: "Athul Krishna", role: "CTO" },
  5: { photo: "/images/team/anupama.webp", name: "Anupama", role: "Project Manager" },
  6: { photo: "/images/team/shafaf.webp", name: "Shafaf", role: "Senior Graphic Designer" },
  7: { photo: "/images/team/sethu.webp", name: "Karthik Sethu", role: "Head of Operations" },
  8: { photo: "/images/team/ziya.webp", name: "Ziya", role: "Content Writer" },
  9: { photo: "/images/team/athul.webp", name: "Athul MR", role: "Creative Director" },
  10: { photo: "/images/team/anand.webp", name: "Anand", role: "Business Development Head" },
};
const roster = ROSTER.map((seat, i) => {
  const t = TEAM_PHOTOS[i];
  return {
    ...seat,
    // A seat with a name here is a real hire: it overrides the ROSTER entry.
    ...(t?.name ? { name: t.name, role: t.role ?? seat.role, filled: true } : {}),
    photo: t?.photo ?? `https://picsum.photos/seed/${PHOTO_SEEDS[i]}/600/600?grayscale`,
  };
});

// The Roster Wall -- a draggable photo sphere (InfiniteMenu, from React
// Bits), per direct founder feedback that the roster read as "text, not a
// team." Every seat -- filled or still open -- carries its own seeded
// picsum placeholder run through picsum's own `grayscale` param to match
// the site's monochrome palette. Swap `photo` for real headshots once
// people exist.
// One line per seat, in ROSTER order, written to match each person's role.
const funLines = [
  "Sets the direction and answers for the result.", // Nived, CEO
  "Turns your story into a plan the market notices.", // Nuhman, CMO
  "The face and voice that put your brand on camera.", // Lisni, Video Presenter
  "Cuts raw footage into videos people watch to the end.", // Jibin, Video Editor
  "Owns the tech: every site, app and system we ship, built to last.", // Athul Krishna, CTO
  "Keeps every project on schedule and everyone in the loop.", // Anupama, Project Manager
  "Designs the visuals that make your brand look sharp.", // Shafaf, Senior Graphic Designer
  "Runs operations end to end, so every delivery lands on time.", // Karthik Sethu, Head of Operations
  "Writes the words that make your audience act.", // Ziya, Content Writer
  "Shapes the big idea and the look behind every campaign.", // Athul MR, Creative Director
  "Finds new clients and grows partnerships for the studio.", // Anand, Business Development Head
];
// Everyone on the team who's named, in roster order, for the sign-off.
const familyNames = roster.filter((r) => r.filled && r.name).map((r) => r.name!);

let openSeatCount = 0;
const menuItems = roster.map((r, i) => ({
  image: r.photo,
  link: r.filled ? "/contact" : "",
  title: r.filled ? r.name! : `Name ${++openSeatCount}`,
  role: r.role ?? "Not confirmed yet",
  description: funLines[i],
}));

export default function TeamPage() {
  return (
    <>
      <Header />

      <main id="main">
        <TeamHero />

        <section className="founders" id="founders">
          <div className="wrap">
            <div className="eyebrow-row">
              <span className="section-index">01</span>
              <p className="eyebrow">Leadership</p>
            </div>
            <RevealHeading as="h2" text="Founder-led, from the first call." />
            <div className="founder-grid">
              {FOUNDERS.map((founder) => (
                <div className="founder-card reveal" key={founder.name}>
                  <span className="founder-avatar founder-avatar--photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={founder.photo} alt={founder.name} />
                  </span>
                  <h3>{founder.name}</h3>
                  <p>{founder.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="roster-wall" id="roster-wall">
          <div className="wrap">
            <div className="eyebrow-row">
              <span className="section-index">02</span>
              <p className="eyebrow">The full roster</p>
            </div>
            <h2 className="sr-only">The full roster</h2>
            <div className={styles.wallStage}>
              <InfiniteMenu items={menuItems} scale={2.6} />
            </div>
          </div>
        </section>

        <FamilySection names={familyNames} />
      </main>

      <Footer />
    </>
  );
}
