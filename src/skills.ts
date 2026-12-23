export interface SkillDefinition {
  name: string;
  description: string;
  instructions: string;
}

export function getOmegaSkills(): SkillDefinition[] {
  return [
    {
      name: "approval-aware-execution",
      description: "Execute night-shift tasks with strict safety and approval boundaries.",
      instructions: "Inspect local guardrails and access rules before executing code modifications or git operations.",
    },
    {
      name: "night-shift-orchestration",
      description: "Manage autonomous scanning, fixing, verification, and reporting cycles.",
      instructions: "Ensure all SonarQube issues are scanned, fixed deterministically via Tirion, verified by the gatekeeper, and reported.",
    },
  ];
}
