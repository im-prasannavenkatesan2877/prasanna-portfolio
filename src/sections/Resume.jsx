import { profileData } from '../data/profile';

/**
 * Legacy standalone Resume section preserved for backwards import compatibility.
 * The active "My Resume" separate document card is rendered at the end of
 * `src/sections/Certifications.jsx` per Section 11 specifications.
 */
export default function Resume() {
  const { documents } = profileData;
  return (
    <section id="resume-legacy" className="hidden" aria-hidden="true">
      <span>{documents.cardTitle}</span>
    </section>
  );
}
