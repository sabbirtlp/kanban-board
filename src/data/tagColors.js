/** Distinct Tailwind pairs so tags look varied; index chosen by tag string hash. */
const TAG_BADGE_PALETTE = [
    "bg-rose-100 text-rose-800",
    "bg-orange-100 text-orange-800",
    "bg-amber-100 text-amber-800",
    "bg-yellow-100 text-yellow-800",
    "bg-lime-100 text-lime-800",
    "bg-emerald-100 text-emerald-800",
    "bg-teal-100 text-teal-800",
    "bg-cyan-100 text-cyan-800",
    "bg-sky-100 text-sky-800",
    "bg-blue-100 text-blue-800",
    "bg-indigo-100 text-indigo-800",
    "bg-violet-100 text-violet-800",
    "bg-purple-100 text-purple-800",
    "bg-fuchsia-100 text-fuchsia-800",
    "bg-pink-100 text-pink-800",
    "bg-red-100 text-red-800",
    "bg-green-100 text-green-800",
    "bg-stone-200 text-stone-800",
    "bg-slate-200 text-slate-800",
];

function hashTagString(tag) {
    const s = String(tag ?? "");
    let h = 0;
    for (let i = 0; i < s.length; i++) {
        h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
    }
    return Math.abs(h);
}

/** Stable “random” badge classes per tag name (same tag → same colors). */
export function getTagBadgeClasses(tag) {
    const i = hashTagString(tag) % TAG_BADGE_PALETTE.length;
    return TAG_BADGE_PALETTE[i];
}

export const KNOWN_TAGS = [
    "Design",
    "Creative",
    "Setup",
    "Operations",
    "Development",
    "Infrastructure",
    "Marketing",
    "Backend",
    "Documentation",
];
