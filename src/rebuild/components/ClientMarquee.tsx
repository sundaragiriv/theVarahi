/**
 * ClientMarquee — the client record, moving.
 *
 * Names, set in the label voice, not borrowed logo files: these are
 * engagements, not endorsements, and a wordmark wall implies the second.
 * The track is rendered twice so the loop is seamless; the copy is hidden
 * from assistive tech. Hover or focus pauses it; reduced motion stops it and
 * lets the list wrap.
 */
import React from 'react';

const ClientMarquee: React.FC<{ clients: string[]; label: string }> = ({ clients, label }) => (
  <div className="vn-marquee" aria-label={label} role="region">
    <ul className="vn-marquee__track">
      {clients.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
    <ul className="vn-marquee__track vn-marquee__track--copy" aria-hidden="true">
      {clients.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  </div>
);

export default ClientMarquee;
