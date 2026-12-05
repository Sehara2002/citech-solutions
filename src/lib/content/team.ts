import { TEAM } from "@/data/team";
import { getR2Text } from "@/lib/r2";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  note: string;
};

function isTeamMember(value: unknown): value is TeamMember {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "role" in value &&
    typeof value.role === "string" &&
    "note" in value &&
    typeof value.note === "string"
  );
}

export function parseTeamMembers(raw: string): TeamMember[] {
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed) || !parsed.every(isTeamMember)) {
    throw new Error("R2 team.json must contain an array of valid team members.");
  }
  return parsed;
}

export async function getTeam(): Promise<TeamMember[]> {
  const raw = await getR2Text("team.json");
  if (raw !== null) return parseTeamMembers(raw);

  return TEAM.map((person, i) => ({
    id: `member-${i + 1}`,
    ...person,
  }));
}
