import fs from "node:fs/promises";
import path from "node:path";
import { TEAM } from "@/data/team";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  note: string;
};

const TEAM_FILE = path.join(process.cwd(), "src", "content", "team.json");

export async function getTeam(): Promise<TeamMember[]> {
  try {
    const raw = await fs.readFile(TEAM_FILE, "utf8");
    const parsed = JSON.parse(raw) as TeamMember[];
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fall back to static seed if team.json doesn't exist yet.
  }

  return TEAM.map((person, i) => ({
    id: `member-${i + 1}`,
    ...person,
  }));
}
