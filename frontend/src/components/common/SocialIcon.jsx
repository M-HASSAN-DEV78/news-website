// A minimal, original set of geometric glyphs standing in for social
// platform marks. Kept intentionally simple (stroke-based, single color)
// so they inherit currentColor like the rest of the icon set.
const PATHS = {
  facebook: 'M13 22v-8h2.6l.4-3H13V9c0-.9.3-1.5 1.7-1.5H16V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7v3h2.6v8h3.4z',
  x: 'M4 4l16 16M20 4L4 20',
  instagram: 'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17 6.6h.01',
  youtube: 'M3.5 7.8A2.7 2.7 0 0 1 6 5.2C8.2 5 10.1 5 12 5s3.8 0 6 .2a2.7 2.7 0 0 1 2.5 2.6c.2 1.4.3 2.8.3 4.2s-.1 2.8-.3 4.2a2.7 2.7 0 0 1-2.5 2.6c-2.2.2-4.1.2-6 .2s-3.8 0-6-.2a2.7 2.7 0 0 1-2.5-2.6C3.3 14.8 3.2 13.4 3.2 12s.1-2.8.3-4.2zM10 9.3l5 2.7-5 2.7V9.3z',
  linkedin: 'M4 4.5h4v4H4v-4zM4.3 10h3.5v10H4.3V10zM11 10h3.4v1.5c.6-1 1.7-1.7 3.2-1.7 2.5 0 4.4 1.6 4.4 5.1V20h-3.5v-4.7c0-1.5-.6-2.5-1.9-2.5-1.1 0-1.7.7-2 1.4-.1.2-.2.6-.2 1V20H11V10z',
};

export default function SocialIcon({ name, size = 16 }) {
  const d = PATHS[name];
  if (!d) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
