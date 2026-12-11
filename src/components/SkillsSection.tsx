import { useRef, useState } from 'react';
import { SKILL_GROUPS, type SkillCategoryGroup } from '../data/portfolio';

type FilterId = SkillCategoryGroup['id'];

function CategoryEmblem({ id }: { id: SkillCategoryGroup['id'] }) {
  if (id === 'Languages') {
    return (
      <svg viewBox="0 0 28 28" width="26" height="26" className="skill-emblem-svg" aria-hidden="true">
        <rect x="3" y="4" width="22" height="20" rx="4" className="emblem-stroke" />
        <path d="M8.5 11.5 12 14.2 8.5 17" className="emblem-accent" />
        <line x1="14" y1="17" x2="19.5" y2="17" className="emblem-cursor" />
      </svg>
    );
  }
  if (id === 'Frameworks') {
    return (
      <svg viewBox="0 0 28 28" width="26" height="26" className="skill-emblem-svg" aria-hidden="true">
        <ellipse cx="14" cy="14" rx="10" ry="4.5" transform="rotate(30 14 14)" className="emblem-stroke" />
        <ellipse cx="14" cy="14" rx="10" ry="4.5" transform="rotate(-30 14 14)" className="emblem-stroke" />
        <circle cx="14" cy="14" r="2.4" className="emblem-dot" />
      </svg>
    );
  }
  if (id === 'Databases & Data') {
    return (
      <svg viewBox="0 0 28 28" width="26" height="26" className="skill-emblem-svg" aria-hidden="true">
        <ellipse cx="14" cy="8" rx="8.5" ry="3.2" className="emblem-stroke" />
        <path d="M5.5 8v12c0 1.8 3.8 3.2 8.5 3.2s8.5-1.4 8.5-3.2V8" className="emblem-stroke" />
        <path d="M5.5 14c0 1.8 3.8 3.2 8.5 3.2s8.5-1.4 8.5-3.2" className="emblem-accent" />
      </svg>
    );
  }
  if (id === 'Cloud & DevOps') {
    return (
      <svg viewBox="0 0 28 28" width="26" height="26" className="skill-emblem-svg" aria-hidden="true">
        <path d="M8.5 20h11.2a4.3 4.3 0 0 0 .7-8.55A5.8 5.8 0 0 0 9 9.8a4.6 4.6 0 0 0-.5 9.2Z" className="emblem-stroke" />
        <circle cx="14" cy="15" r="2" className="emblem-dot" />
      </svg>
    );
  }
  if (id === 'CS Fundamentals') {
    return (
      <svg viewBox="0 0 28 28" width="26" height="26" className="skill-emblem-svg" aria-hidden="true">
        <line x1="7" y1="20" x2="14" y2="8" className="emblem-stroke" />
        <line x1="14" y1="8" x2="21" y2="20" className="emblem-stroke" />
        <line x1="7" y1="20" x2="21" y2="20" className="emblem-accent" />
        <circle cx="14" cy="8" r="2.6" className="emblem-dot" />
        <circle cx="7" cy="20" r="2.3" className="emblem-dot" />
        <circle cx="21" cy="20" r="2.3" className="emblem-dot" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" width="26" height="26" className="skill-emblem-svg" aria-hidden="true">
      <path d="M7.5 10.5A7.5 7.5 0 0 1 20 8.2M20.5 17.5A7.5 7.5 0 0 1 8 19.8" className="emblem-stroke" />
      <path d="m17.5 8.5 2.8.1-.1-2.8M10.5 19.5l-2.8-.1.1 2.8" className="emblem-accent" />
    </svg>
  );
}

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const categories: { id: FilterId; label: string }[] = [
    { id: 'all', label: 'All Skills' },
    ...SKILL_GROUPS.map((g) => ({ id: g.id, label: g.label })),
  ];

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeFilter);

  const handleSelectTab = (id: FilterId, idx: number) => {
    setActiveFilter(id);
    tabRefs.current[idx]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = categories.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % total;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + total) % total;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = total - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      handleSelectTab(categories[nextIdx].id, nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section id="skills" className="section-block section-subtle">
      <div className="shell">
        <header className="section-header-split">
          <div className="section-index-tag">03 // TECHNICAL SKILLS</div>
          <div className="section-header-copy">
            <h2 className="section-heading">Core Technologies &amp; Engineering Practices</h2>
            <p className="section-lead">
              Full stack from Java Spring Boot microservices and AWS container orchestration to Python automation, SQL, and applied machine learning.
            </p>
          </div>
        </header>

        <div
          className="skill-tablist"
          role="tablist"
          aria-label="Filter technical skills by category"
          {...({ focusgroup: 'tablist nomemory' } as Record<string, string>)}
        >
          {categories.map((cat, idx) => {
            const isSelected = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`skill-tab-${cat.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                {...(isSelected ? ({ focusgroupstart: '' } as Record<string, string>) : {})}
                className={`skill-tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => handleSelectTab(cat.id, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-labelledby={`skill-tab-${activeFilter}`}
          className="skills-bento-grid"
        >
          {visibleGroups.map((group) => (
            <div key={group.id} className="skill-group-panel reveal-card">
              <div className="skill-group-head">
                <CategoryEmblem id={group.id} />
                <div>
                  <h3 className="skill-group-title">{group.label}</h3>
                  <span className="skill-count-tag">{group.items.length} capabilities</span>
                </div>
              </div>
              <ul className="pill-list">
                {group.items.map((item) => (
                  <li key={item} className="skill-pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
