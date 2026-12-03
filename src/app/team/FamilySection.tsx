import styles from "./team.module.css";

// "Inside Insights" -- the team talking about how it works, in its own
// voice. Replaces the old stats block, which moved to /about.
const FAMILY_NOTES = [
  {
    title: "We learn you first",
    text: "Before a single design, we learn how your business really runs: who buys, why they hesitate, what you'd never say in an ad. We read your comments, sit in on your calls and visit the shop floor when we can. The work gets good once we know you almost as well as you do.",
  },
  {
    title: "One room, no relay",
    text: "The writer hears the designer's idea while it's still a sketch. The person running your ads talks to the person editing your reel. Nothing gets passed down a chain, so nothing gets lost on the way to you.",
  },
  {
    title: "Family, not headcount",
    text: "We cover for each other, argue over the small details, and celebrate a client's win like it's our own. A project is done when it's right, not when the hours run out.",
  },
];
export default function FamilySection({ names }: { names: string[] }) {
  return (
    <section className={`panel-light ${styles.family}`} aria-labelledby="family-heading">
      <div className="wrap">
        <div className="eyebrow-row">
          <span className="section-index">03</span>
          <p className="eyebrow">Inside Insights</p>
        </div>
        <h2 id="family-heading" className={`${styles.familyHeading} reveal`}>
          <span className="tone-dark">We don&apos;t work for your brand from a distance.</span>{" "}
          <span className="tone-dim">We move in with it.</span>
        </h2>

        <div className={styles.familyGrid}>
          {FAMILY_NOTES.map((note, i) => (
            <div className={`${styles.familyNote} reveal`} key={note.title}>
              <span className={styles.familyNum}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.familyTitle}>{note.title}</h3>
              <p className={styles.familyText}>{note.text}</p>
            </div>
          ))}
        </div>

        <div className={`${styles.familySign} reveal`}>
          <p className={styles.familySignLabel}>Signed, the family</p>
          <p className={styles.familyNames}>{names.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
