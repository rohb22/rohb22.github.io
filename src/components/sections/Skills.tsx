import { skillGroups } from '../../data/skills';
import { Section } from '../layout/Section';
import { SkillGroupCard } from '../ui/SkillGroupCard';

export function Skills() {
  return (
    <Section
      id="skills"
      label="03 / Skills"
      title="My toolkit"
    >
      <div className="card-grid">
        {skillGroups.map((group) => (
          <SkillGroupCard key={group.id} group={group} />
        ))}
      </div>
    </Section>
  );
}
