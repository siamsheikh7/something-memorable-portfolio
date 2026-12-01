export type SkillCategoryId = "frontend" | "backend" | "database" | "tools";

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  blurb: string;
}

export interface Skill {
  name: string;
  /** Key inside src/lib/icons.ts — renders nothing when unknown. */
  icon: string;
  /** Factual one-liner; deliberately no proficiency percentages. */
  note: string;
  category: SkillCategoryId;
}
