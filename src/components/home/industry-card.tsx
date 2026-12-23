import {
  Car,
  Cpu,
  Factory,
  Pill,
  Sofa,
  Utensils,
  type LucideIcon,
} from 'lucide-react';

export type Sector = {
  readonly title: string;
  readonly text: string;
  readonly tags: readonly string[];
};

// Order matches `sectors` in content.ts.
export const sectorIcons: readonly LucideIcon[] = [
  Car,
  Pill,
  Cpu,
  Sofa,
  Utensils,
  Factory,
];

/**
 * Industry card used by the homepage carousel (compact: icon, title, tags)
 * and the Industries page (full: adds the description).
 */
export function IndustryCard({
  sector,
  index,
  compact = false,
  id,
}: {
  sector: Sector;
  index: number;
  compact?: boolean;
  id?: string;
}) {
  const Icon = sectorIcons[index % sectorIcons.length];
  return (
    <li
      className={`industry-slide${compact ? ' industry-slide-compact' : ''}`}
      id={id}
    >
      {/* Oversized outline of the same icon, cropped by the card */}
      <Icon
        className="industry-slide-mark"
        strokeWidth={0.6}
        aria-hidden="true"
        focusable="false"
      />
      <Icon
        className="industry-slide-icon"
        strokeWidth={1.4}
        aria-hidden="true"
        focusable="false"
      />
      <h3>{sector.title}</h3>
      {!compact && <p>{sector.text}</p>}
      <ul className="industry-slide-tags">
        {sector.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </li>
  );
}
