import { NextResponse } from "next/server";
import { getAllTeams, getTeamById } from "@/data/mockData";

export async function GET() {
  try {
    return NextResponse.json({ players: getAllTeams().flatMap(t => t.players.map(p => ({ ...p, team: t.shortName, teamId: t.id }))) });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch players" },
      { status: 500 }
    );
  }
}
