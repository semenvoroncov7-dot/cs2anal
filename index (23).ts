import { NextResponse } from "next/server";
import { getTeamById } from "@/data/mockData";
import { calculatePrediction } from "@/lib/prediction/model";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const team = getTeamById(params.id);
    if (!team) {
      return NextResponse.json({ error: "Team not found" }, { status: 404 });
    }
    return NextResponse.json({ team });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch team" },
      { status: 500 }
    );
  }
}
