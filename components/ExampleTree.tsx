// Illustrative example tree: the Kuru family of the Mahābhārata, six
// generations from Śāntanu down to Parīkṣit. This is NOT a user's tree
// — it exists only so the landing page can show what a VanshVriksh tree
// looks like (see app/page.tsx). Coordinates are hand-laid-out: couples
// sit side by side, children drop from the couple's midpoint.
//
// Clan color coding: Pāṇḍavas blue, Kauravas red, Karṇa amber (Kuntī's
// son by Sūrya, who fought for the Kauravas), everyone else the plain
// teal default. Drop lines take the children's clan color when they
// agree. Two truths the drawing has to carry:
//   - Dhṛtarāṣṭra and Gāndhārī had a hundred sons and one daughter;
//     only Duryodhana, Duḥśāsana and Duḥśalā are drawn, the other 97
//     brothers are named in the panel caption, not drawn.
//   - Draupadī was wife of all five Pāṇḍavas: she sits beside them
//     with no single marriage link (any one link would be false), and
//     her five sons drop from their fathers with "son of Draupadī"
//     under their names.
type Clan = "pandava" | "kaurava" | "karna";

interface ExampleNode {
  id: string;
  name: string;
  /** Role/epithet under the name (no reliable dates exist here). */
  sub: string;
  clan?: Clan;
  cx: number;
  cy: number;
}

const NODES: ExampleNode[] = [
  // Row 0 — Śāntanu and his two queens
  { id: "ganga", name: "Gaṅgā", sub: "Goddess Gaṅgā", cx: 300, cy: 60 },
  { id: "shantanu", name: "Śāntanu", sub: "King of Hastināpura", cx: 480, cy: 60 },
  { id: "satyavati", name: "Satyavatī", sub: "Queen · fisher-princess", cx: 660, cy: 60 },
  // Row 1 — Śāntanu's sons
  { id: "bhishma", name: "Bhīṣma", sub: "Devavrata · the grandsire", cx: 390, cy: 210 },
  { id: "chitrangada", name: "Citrāṅgada", sub: "King · died childless", cx: 640, cy: 210 },
  { id: "vichitravirya", name: "Vicitrāvīrya", sub: "King of Hastināpura", cx: 820, cy: 210 },
  { id: "ambika", name: "Ambikā", sub: "Queen · mother of Dhṛtarāṣṭra", cx: 1000, cy: 210 },
  { id: "ambalika", name: "Ambālikā", sub: "Queen · mother of Pāṇḍu", cx: 1180, cy: 210 },
  // Row 2 — the next generation
  { id: "dhritarashtra", name: "Dhṛtarāṣṭra", sub: "The blind king", clan: "kaurava", cx: 560, cy: 360 },
  { id: "gandhari", name: "Gāndhārī", sub: "Queen · blindfolded herself", clan: "kaurava", cx: 740, cy: 360 },
  { id: "pandu", name: "Pāṇḍu", sub: "The pale king", clan: "pandava", cx: 940, cy: 360 },
  { id: "kunti", name: "Kuntī", sub: "Mother of the Pāṇḍavas", clan: "pandava", cx: 1120, cy: 360 },
  { id: "madri", name: "Mādrī", sub: "Second queen", clan: "pandava", cx: 1300, cy: 360 },
  { id: "vidura", name: "Vidura", sub: "Wise minister", cx: 1480, cy: 360 },
  // Row 3 — Kauravas, Pāṇḍavas, Karṇa, Draupadī
  { id: "duryodhana", name: "Duryodhana", sub: "Eldest Kaurava", clan: "kaurava", cx: 300, cy: 510 },
  { id: "dushasana", name: "Duḥśāsana", sub: "Kaurava", clan: "kaurava", cx: 480, cy: 510 },
  { id: "dushala", name: "Duḥśalā", sub: "Only Kaurava sister", clan: "kaurava", cx: 660, cy: 510 },
  { id: "yudhishthira", name: "Yudhiṣṭhira", sub: "Eldest Pāṇḍava", clan: "pandava", cx: 860, cy: 510 },
  { id: "bhima", name: "Bhīma", sub: "Pāṇḍava", clan: "pandava", cx: 1030, cy: 510 },
  { id: "arjuna", name: "Arjuna", sub: "Pāṇḍava", clan: "pandava", cx: 1200, cy: 510 },
  { id: "nakula", name: "Nakula", sub: "Pāṇḍava · twin", clan: "pandava", cx: 1370, cy: 510 },
  { id: "sahadeva", name: "Sahadeva", sub: "Pāṇḍava · twin", clan: "pandava", cx: 1540, cy: 510 },
  { id: "karna", name: "Karṇa", sub: "Kuntī's son · Kaurava ally", clan: "karna", cx: 1710, cy: 510 },
  { id: "draupadi", name: "Draupadī", sub: "Wife of all five Pāṇḍavas", clan: "pandava", cx: 1890, cy: 510 },
  // Row 4 — the Pāṇḍavas' sons
  { id: "ghatotkacha", name: "Ghaṭotkaca", sub: "Son of Bhīma & Hiḍimbī", clan: "pandava", cx: 300, cy: 660 },
  { id: "iravan", name: "Irāvan", sub: "Son of Arjuna & Ulūpī", clan: "pandava", cx: 480, cy: 660 },
  { id: "babruvahana", name: "Babrūvāhana", sub: "Son of Arjuna & Citrāṅgadā", clan: "pandava", cx: 660, cy: 660 },
  { id: "prativindhya", name: "Prativindhya", sub: "Son of Yudhiṣṭhira & Draupadī", clan: "pandava", cx: 860, cy: 660 },
  { id: "sutasoma", name: "Sutasoma", sub: "Son of Bhīma & Draupadī", clan: "pandava", cx: 1030, cy: 660 },
  { id: "shrutakirti", name: "Śrutakīrti", sub: "Son of Arjuna & Draupadī", clan: "pandava", cx: 1200, cy: 660 },
  { id: "shatanika", name: "Śatānīka", sub: "Son of Nakula & Draupadī", clan: "pandava", cx: 1370, cy: 660 },
  { id: "shrutasena", name: "Śrutasena", sub: "Son of Sahadeva & Draupadī", clan: "pandava", cx: 1540, cy: 660 },
  { id: "abhimanyu", name: "Abhimanyu", sub: "Son of Arjuna & Subhadrā", clan: "pandava", cx: 1710, cy: 660 },
  { id: "uttara", name: "Uttarā", sub: "Wife of Abhimanyu", clan: "pandava", cx: 1890, cy: 660 },
  // Row 5 — Parīkṣit
  { id: "parikshit", name: "Parīkṣit", sub: "King after the war", clan: "pandava", cx: 1800, cy: 810 },
];

const COUPLES: [string, string][] = [
  ["ganga", "shantanu"],
  ["shantanu", "satyavati"],
  ["vichitravirya", "ambika"],
  ["vichitravirya", "ambalika"],
  ["dhritarashtra", "gandhari"],
  ["pandu", "kunti"],
  ["pandu", "madri"],
  ["abhimanyu", "uttara"],
];

// A parent group drops from a couple's midpoint (or a single parent's
// card) down to a bar, then to each child (or child couple's midpoint).
// `lane` staggers the bar when two groups' bars would overlap in the
// same band; `color` paints the fork in a clan color.
const GROUPS: {
  parents: [string, string?];
  children: string[];
  lane?: number;
  color?: string;
}[] = [
  { parents: ["ganga", "shantanu"], children: ["bhishma"] },
  { parents: ["shantanu", "satyavati"], children: ["chitrangada", "vichitravirya"] },
  { parents: ["vichitravirya", "ambika"], children: ["dhritarashtra"], color: "#e11d48" },
  { parents: ["vichitravirya", "ambalika"], children: ["pandu"], color: "#3b82f6" },
  { parents: ["vichitravirya"], children: ["vidura"] },
  { parents: ["dhritarashtra", "gandhari"], children: ["duryodhana", "dushasana", "dushala"], color: "#e11d48" },
  { parents: ["pandu", "kunti"], children: ["yudhishthira", "bhima", "arjuna"], color: "#3b82f6" },
  { parents: ["pandu", "madri"], children: ["nakula", "sahadeva"], color: "#3b82f6" },
  { parents: ["kunti"], children: ["karna"], lane: 1, color: "#d97706" },
  { parents: ["bhima"], children: ["ghatotkacha", "sutasoma"], color: "#3b82f6" },
  { parents: ["arjuna"], children: ["iravan", "babruvahana", "shrutakirti", "abhimanyu"], lane: 1, color: "#3b82f6" },
  { parents: ["yudhishthira"], children: ["prativindhya"], color: "#3b82f6" },
  { parents: ["nakula"], children: ["shatanika"], color: "#3b82f6" },
  { parents: ["sahadeva"], children: ["shrutasena"], color: "#3b82f6" },
  { parents: ["abhimanyu", "uttara"], children: ["parikshit"], color: "#3b82f6" },
];

const NODE_W = 150;
const NODE_H = 54;

const CLAN_STYLE: Record<Clan, { fill: string; stroke: string }> = {
  pandava: { fill: "#dbeafe", stroke: "#3b82f6" },
  kaurava: { fill: "#ffe4e6", stroke: "#e11d48" },
  karna: { fill: "#fef3c7", stroke: "#d97706" },
};

function byId(id: string): ExampleNode {
  return NODES.find((n) => n.id === id)!;
}

/** Midpoint of a person, or of their couple if they are married here. */
function childMid(id: string): number {
  for (const [a, b] of COUPLES) {
    if (a === id || b === id) return (byId(a).cx + byId(b).cx) / 2;
  }
  return byId(id).cx;
}

export default function ExampleTree({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 2000 890"
      className={className}
      role="img"
      aria-label="Illustrative example family tree: the Kuru family of the Mahabharata, from Shantanu down to Parikshit, with the Pandava clan in blue and the Kaurava clan in red"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Parent → child drops */}
      {GROUPS.map((g, i) => {
        const parentMid =
          g.parents.length === 2
            ? (byId(g.parents[0]).cx + byId(g.parents[1]!).cx) / 2
            : byId(g.parents[0]).cx;
        const parentBottom = byId(g.parents[0]).cy + NODE_H / 2;
        const childTop = byId(g.children[0]).cy - NODE_H / 2;
        const barY = (parentBottom + childTop) / 2 + (g.lane ?? 0) * 10;
        const mids = g.children.map(childMid);
        // The bar spans the stem too: a single child rarely sits under
        // the parents' midpoint (e.g. Dhṛtarāṣṭra under the
        // Vicitrāvīrya–Ambikā midpoint), and without this the stem and
        // the drop would be two disconnected stubs.
        const xs = [parentMid, ...mids];
        const min = Math.min(...xs);
        const max = Math.max(...xs);
        const color = g.color ?? "#a7d7c5";
        return (
          <g key={i} stroke={color} strokeWidth="2" fill="none">
            <line x1={parentMid} y1={parentBottom} x2={parentMid} y2={barY} />
            {min !== max && <line x1={min} y1={barY} x2={max} y2={barY} />}
            {mids.map((m, j) => (
              <line key={j} x1={m} y1={barY} x2={m} y2={childTop} />
            ))}
          </g>
        );
      })}
      {/* Couple links */}
      {COUPLES.map(([a, b], i) => {
        const na = byId(a);
        const nb = byId(b);
        const mid = (na.cx + nb.cx) / 2;
        return (
          <g key={i}>
            <line
              x1={na.cx + NODE_W / 2}
              y1={na.cy}
              x2={nb.cx - NODE_W / 2}
              y2={nb.cy}
              stroke="#a7d7c5"
              strokeWidth="2"
            />
            <circle cx={mid} cy={na.cy} r="4" fill="#fff" stroke="#a7d7c5" strokeWidth="2" />
          </g>
        );
      })}
      {/* People */}
      {NODES.map((n) => {
        const style = n.clan ? CLAN_STYLE[n.clan] : { fill: "#ffffff", stroke: "#a7d7c5" };
        return (
          <g key={n.id}>
            <rect
              x={n.cx - NODE_W / 2}
              y={n.cy - NODE_H / 2}
              width={NODE_W}
              height={NODE_H}
              rx="12"
              fill={style.fill}
              stroke={style.stroke}
              strokeWidth="1.5"
            />
            <text
              x={n.cx}
              y={n.cy - 2}
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill="#1c1917"
            >
              {n.name}
            </text>
            <text
              x={n.cx}
              y={n.cy + 16}
              textAnchor="middle"
              fontSize="10.5"
              fill="#78716c"
              {...(n.sub.length * 5.3 > 140
                ? { textLength: 140, lengthAdjust: "spacingAndGlyphs" as const }
                : {})}
            >
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
