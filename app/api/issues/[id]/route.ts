import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { patchIssueSchema } from "@/app/validationSchemas";
import { prisma } from "@/prisma/client";
import authOptions from "@/app/auth/authOptions";
import { isAdmin } from "@/app/auth/isAdmin";
import { parseIssueId } from "@/app/utils";
import { readJson } from "@/app/api/_lib/readJson";

interface Context {
  params: Promise<{ id: string }>;
}

const invalidId = () =>
  NextResponse.json({ error: "Invalid issue id." }, { status: 400 });

export async function PATCH(request: NextRequest, { params }: Context) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({}, { status: 401 });
  }

  const id = parseIssueId((await params).id);
  if (id === null) return invalidId();

  const json = await readJson(request);
  if (!json.ok)
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });

  const validation = patchIssueSchema.safeParse(json.body);
  if (!validation.success)
    return NextResponse.json(validation.error.issues, { status: 400 });

  const { assignedToUserId, title, description, status } = validation.data;
  if (assignedToUserId) {
    const user = await prisma.user.findUnique({
      where: { id: assignedToUserId },
    });

    if (!user)
      return NextResponse.json({ error: "Invalid user." }, { status: 404 });
  }

  const issue = await prisma.issue.findUnique({ where: { id } });
  if (!issue)
    return NextResponse.json({ error: "Invalid issue." }, { status: 404 });

  const updatedIssue = await prisma.issue.update({
    where: { id },
    data: {
      title,
      description,
      assignedToUserId,
      status,
    },
  });

  return NextResponse.json(updatedIssue);
}

export async function DELETE(request: NextRequest, { params }: Context) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({}, { status: 401 });
  }
  if (!isAdmin(session)) {
    return NextResponse.json(
      { error: "Only admins can delete issues." },
      { status: 403 },
    );
  }

  const id = parseIssueId((await params).id);
  if (id === null) return invalidId();

  const issue = await prisma.issue.findUnique({ where: { id } });
  if (!issue)
    return NextResponse.json({ error: "Invalid issue." }, { status: 404 });

  const deletedIssue = await prisma.issue.delete({ where: { id } });

  return NextResponse.json(deletedIssue);
}
