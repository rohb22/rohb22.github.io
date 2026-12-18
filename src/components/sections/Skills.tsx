import { skillGroups } from '../../data/skills';
import { Section } from '../layout/Section';
import { SkillGroupCard } from '../ui/SkillGroupCard';

export function Skills() {
  return (
    <Section
      id="skills"
      label="Skills"
      title="Languages and tools"
    >
      <div className="card-grid">
        {skillGroups.map((group) => (
          <SkillGroupCard key={group.id} group={group} />
        ))}
      </div>
    </Section>
  );
}
