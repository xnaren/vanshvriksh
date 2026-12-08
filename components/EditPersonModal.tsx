// Modal for editing a person's details. Submits to the updatePerson
// server action, then closes. Rendered by TreeView when a card's Edit
// button is clicked. Opens with the person's recorded relations listed
// up top, so an edit never starts from a blank picture of the family.
"use client";

import { useState } from "react";
import type { Person, PersonPrivacy, SpouseLink } from "@/lib/types";
import { PERSON_PRIVACY } from "@/lib/types";
import { updatePerson } from "@/app/trees/[id]/actions";
import { relationsOf } from "./tree-graph";
import { displayName } from "./MemberCard";

function fullName(p: Person) {
  return `${p.given_name}${p.family_name ? " " + p.family_name : ""}`;
}

function initials(p: Person) {
  const a = p.given_name.trim().charAt(0);
  const b = (p.family_name ?? "").trim().charAt(0);
  return (a + b).toUpperCase() || "?";
}

export default function EditPersonModal({
  treeId,
  person,
  persons,
  spouses,
  isOwner,
  onClose,
}: {
  treeId: string;
  person: Person;
  /** Whole tree, so the modal can list the person's recorded relations. */
  persons: Person[];
  spouses: SpouseLink[];
  /** Only the owner can change privacy; editors see it read-only. */
  isOwner: boolean;
  onClose: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const rel = relationsOf(persons, spouses, person.id);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await updatePerson(treeId, person.id, new FormData(e.currentTarget));
      onClose();
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Edit {fullName(person)}</h3>
          <button
            type="button"
            className="text-stone-400 hover:text-stone-700 text-xl leading-none px-2"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {error && (
          <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">
            {error}
          </div>
        )}

        {/* Recorded relations — read-only context for the edit. */}
        <div className="mb-4 bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm space-y-1">
          <p className="font-semibold text-xs uppercase tracking-wide text-stone-500">
            Recorded relations
          </p>
          {[
            ["Father", rel.father ? displayName(rel.father) : null],
            ["Mother", rel.mother ? displayName(rel.mother) : null],
            ["Spouse", rel.spouse ? displayName(rel.spouse) : null],
            [
              "Children",
              rel.children.length > 0
                ? rel.children.map(displayName).join(", ")
                : null,
            ],
            [
              "Siblings",
              rel.siblings.length > 0
                ? rel.siblings.map(displayName).join(", ")
                : null,
            ],
          ].map(([label, value]) => (
            <div key={label} className="flex gap-2">
              <span className="text-stone-400 w-20 shrink-0">{label}</span>
              <span className={value ? "text-stone-700" : "text-stone-400 italic"}>
                {value ?? "Not recorded"}
              </span>
            </div>
          ))}
          <p className="text-xs text-stone-400 pt-1">
            Relations change from the tree (add / link / delete), not from
            this form.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          <div className="flex items-center gap-4">
            {person.photo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={person.photo_url}
                alt={fullName(person)}
                className="w-16 h-16 rounded-full object-cover border border-stone-200"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-semibold text-lg">
                {initials(person)}
              </div>
            )}
            <div className="text-sm">
              <label className="block font-medium mb-1">
                Photo
                <input
                  type="file"
                  name="photo"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="block mt-1 text-xs"
                />
              </label>
              <p className="text-xs text-stone-500">
                JPEG/PNG/WebP/GIF, up to 2&nbsp;MB.
              </p>
              {person.photo_url && (
                <label className="flex items-center gap-1.5 text-xs mt-1">
                  <input
                    type="checkbox"
                    name="remove_photo"
                    className="w-3.5 h-3.5"
                  />
                  Remove current photo
                </label>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Given name *</label>
              <input name="given_name" defaultValue={person.given_name} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Family name</label>
              <input name="family_name" defaultValue={person.family_name ?? ""} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Nickname</label>
              <input name="nickname" defaultValue={person.nickname ?? ""} placeholder="e.g. Chintu" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Gotra</label>
              <input name="gotra" defaultValue={person.gotra ?? ""} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Gender</label>
              <select name="gender" defaultValue={person.gender ?? ""}>
                <option value="">—</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Date of birth</label>
              <input name="dob" type="date" defaultValue={person.dob ?? ""} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Place of birth</label>
              <input name="birth_place" defaultValue={person.birth_place ?? ""} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Date of passing</label>
              <input name="dod" type="date" defaultValue={person.dod ?? ""} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Native place</label>
              <input name="native_place" defaultValue={person.native_place ?? ""} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Current location</label>
              <input name="current_location" defaultValue={person.current_location ?? ""} placeholder="e.g. Hyderabad" />
            </div>
          </div>

          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="is_living"
                defaultChecked={person.is_living}
                className="w-4 h-4"
              />
              Living
            </label>
          </div>

          <div>
            <span className="block text-sm font-medium mb-1">Privacy</span>
            {isOwner ? (
              <div className="space-y-1.5">
                {(Object.keys(PERSON_PRIVACY) as PersonPrivacy[]).map(
                  (key) => (
                    <label
                      key={key}
                      className="flex items-start gap-2 text-sm"
                    >
                      <input
                        type="radio"
                        name="privacy"
                        value={key}
                        defaultChecked={
                          (person.privacy ?? "public") === key
                        }
                        className="w-4 h-4 mt-0.5"
                      />
                      <span>
                        <span className="font-medium">
                          {PERSON_PRIVACY[key].label}
                        </span>
                        <span className="block text-xs text-stone-500">
                          {PERSON_PRIVACY[key].hint}
                        </span>
                      </span>
                    </label>
                  )
                )}
              </div>
            ) : (
              <p className="text-sm text-stone-600">
                {PERSON_PRIVACY[person.privacy ?? "public"].label} — only the
                tree owner can change this.
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Notes</label>
            <textarea name="notes" rows={2} defaultValue={person.notes ?? ""} />
          </div>

          <div className="flex gap-3 pt-1">
            <button type="submit" disabled={busy} className="flex-1">
              {busy ? "Saving…" : "Save changes"}
            </button>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
