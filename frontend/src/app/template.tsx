/**
 * Applies a short fade-and-rise entrance to every route. The template gets a
 * new key on navigation, so the animation replays on each page change while
 * the fixed header stays put. Motion is disabled by the reduced-motion rules
 * in globals.css.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
