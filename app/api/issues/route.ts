import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/prisma/client";
import { issueSchema } from "@/app/validationSchemas";
import authOptions from "@/app/auth/authOptions";
import { readJson } from "@/app/api/_lib/readJson";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({}, { status: 401 });
  }

  const json = await readJson(request);
  if (!json.ok)
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });

  const validation = issueSchema.safeParse(json.body);
  if (!validation.success)
    return NextResponse.json(validation.error.issues, { status: 400 });

  const { title, description } = validation.data;
  const newIssue = await prisma.issue.create({
    data: { title, description },
  });

  return NextResponse.json(newIssue, { status: 201 });
}
