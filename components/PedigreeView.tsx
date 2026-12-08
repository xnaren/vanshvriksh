// Single-tree pedigree: every person appears exactly once, positioned by
// the graph layout in tree-graph.ts (layoutSingleTree), with parent->child
// lines drawn as independent SVG edges. Ancestor couples converge on the
// couple below them, so both spouses show their own parents in ONE
// connected tree — no duplicate cards, no captions, no jump links, and no
// line ever lands on the wrong person (lines may cross; they never join
// falsely).
//
// Line colors are per person, by their role in their own couple: the
// line dropping to a husband from his parents is blue, to a wife from
// her parents is orange — at every couple in the tree, not just the
// central one. A person with no couple inherits a coupled sibling's
// color; children with no coupled sibling (e.g. the central couple's
// own kids) are teal/shared. A fork's stem and bar take the drops'
// color when they agree, else teal.
//
// Line STYLE separates generation bands: bands touching the current
// (focal) generation are solid; each band further out — grandparents,
// grandchildren, and beyond — steps dashed, then dotted, then the
// cycle repeats, so overlapping lines stay traceable in a big tree.
"use client";

import { useMemo } from "react";
import type { Person, PersonPrivacy, SpouseLink } from "@/lib/types";
import { layoutSingleTree, type LineSide, type PersonRelations } from "./tree-graph";
import MemberCard, { displayName } from "./MemberCard";

export interface ViewCallbacks {
  canEdit: boolean;
  /** Only the owner sees (and can use) the privacy toggle. */
  isOwner: boolean;
  zoom: number;
  onEdit: (p: Person) => void;
  onDelete: (p: Person) => void;
  onAdd: (p: Person) => void;
  /** Owner-only privacy flip; the toggle reverts itself on failure. */
  onPrivacyChange: (p: Person, next: PersonPrivacy) => Promise<void>;
  onJumpBirthFamily: (unitKey: string) => void;
  /** Recorded relations of a person, for hover tooltips and modals. */
  getRelations: (p: Person) => PersonRelations;
}

const SIDE_COLOR: Record<LineSide, string> = {
  husband: "#4a9eda",
  wife: "#ef8a2a",
  shared: "#7db8a4",
};

export default function PedigreeView({
  persons,
  spouses,
  cb,
}: {
  persons: Person[];
  spouses: SpouseLink[];
  cb: ViewCallbacks;
}) {
  const layout = useMemo(
    // Tighter generation rows: 100px rows with 58px cards leave a
    // 42px parent->child gap, down from 92px (150px rows) — the
    // vertical lines are now less than half their old length.
    // Hourglass keeps the old 150px rows (its own layout).
    () => layoutSingleTree(persons, spouses, { rowH: 100 }),
    [persons, spouses]
  );
  const card = (person: Person) => (
    <MemberCard
      p={person}
      canEdit={cb.canEdit}
      isOwner={cb.isOwner}
      zoom={cb.zoom}
      onEdit={cb.onEdit}
      onDelete={cb.onDelete}
      onAdd={cb.onAdd}
      onPrivacyChange={cb.onPrivacyChange}
      relations={cb.getRelations(person)}
    />
  );
  return (
    <div
      className="relative"
      style={{ width: layout.width, height: layout.height }}
    >
      <svg
        className="absolute left-0 top-0"
        width={layout.width}
        height={layout.height}
        aria-hidden
      >
        {layout.forks.map((f) => (
          <g
            key={f.parentKey}
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={
              f.style === "dash" ? "7 5" : f.style === "dot" ? "0.5 5" : undefined
            }
          >
            <g stroke={SIDE_COLOR[f.side]}>
              <line x1={f.stemX} y1={f.stemTop} x2={f.stemX} y2={f.barY} />
              <line x1={f.barX0} y1={f.barY} x2={f.barX1} y2={f.barY} />
            </g>
            {f.drops.map((dr) => (
              <line
                key={dr.personId}
                stroke={SIDE_COLOR[dr.side]}
                x1={dr.x}
                y1={f.barY}
                x2={dr.x}
                y2={dr.top}
              />
            ))}
          </g>
        ))}
      </svg>
      {layout.units.map((u) => (
        <div
          key={u.key}
          className="absolute flex flex-col items-center"
          style={{ left: u.x, top: u.y }}
          data-unit-key={u.main.id}
        >
          <div className="flex items-center">
            {card(u.main)}
            {u.pair && (
              <>
                {/* marriage node — exactly JUNCTION_W wide so the pair
                    card lands where the layout computed it */}
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{ width: 30 }}
                  aria-hidden
                >
                  <div className="w-full h-0.5 bg-rose-300 relative flex items-center justify-center">
                    <span className="bg-white border border-rose-300 text-rose-500 rounded-full w-5 h-5 flex items-center justify-center text-[10px] leading-none">
                      ⚭
                    </span>
                  </div>
                </div>
                {card(u.pair)}
              </>
            )}
          </div>
          {u.spouseNote && (
            <div className="text-xs text-stone-500 mt-1">
              ⚭ {displayName(u.spouseNote)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
