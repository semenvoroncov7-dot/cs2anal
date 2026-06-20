import { NextResponse } from "next/server";
import { getAllMatches } from "@/server/services/matches";
import { calculatePrediction } from "@/lib/prediction/model";

export async function GET(request: Request) {
  try {
    const matches = getAllMatches();
    
    // Add predictions to each match
    const matchesWithPredictions = matches.map(match => ({
      matchId: match.id,
      teamA: match.teamA.name,
      teamB: match.teamB.name,
      tournament: match.tournament,
      stage: match.stage,
      startTime: match.startTime,
      format: match.format,
      isLan: match.isLan,
      status: match.status,
      prediction: calculatePrediction(match),
    }));

    return NextResponse.json({ matches: matchesWithPredictions });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch matches" },
      { status: 500 }
    );
  }
}
