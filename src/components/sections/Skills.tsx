import { skillGroups } from '../../data/skills';
import { Section } from '../layout/Section';
import { SkillGroupCard } from '../ui/SkillGroupCard';

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      intro="Languages, frameworks, and tools I use to build software."
    >
      <div className="card-grid">
        {skillGroups.map((group) => (
          <SkillGroupCard key={group.id} group={group} />
        ))}
      </div>
    </Section>
  );
}
