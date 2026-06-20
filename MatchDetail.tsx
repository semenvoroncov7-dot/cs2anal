import { NextResponse } from "next/server";
import { getMatchById } from "@/server/services/matches";
import { calculatePrediction } from "@/lib/prediction/model";
import { generateExplanation } from "@/lib/ai/explanation";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const match = getMatchById(params.id);
    if (!match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 });
    }

    const prediction = calculatePrediction(match);
    const explanation = generateExplanation(prediction, match.teamA, match.teamB, match);

    return NextResponse.json({
      matchId: match.id,
      teamA: match.teamA.name,
      teamB: match.teamB.name,
      tournament: match.tournament,
      stage: match.stage,
      startTime: match.startTime,
      format: match.format,
      isLan: match.isLan,
      status: match.status,
      prediction: {
        ...prediction,
        explanation,
      },
      sources: match.sources,
      lastDataUpdate: match.lastDataUpdate,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch match details" },
      { status: 500 }
    );
  }
}
