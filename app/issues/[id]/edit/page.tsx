import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/prisma/client";
import EditIssueForm from "@/app/issues/[id]/edit/EditIssueForm";
import { parseIssueId } from "@/app/utils";

interface Props {
  params: Promise<{ id: string }>;
}

async function EditIssuePage({ params }: Props) {
  const id = parseIssueId((await params).id);
  if (id === null) notFound();

  const issue = await prisma.issue.findUnique({ where: { id } });

  if (!issue) notFound();

  return <EditIssueForm issue={issue} />;
}

export default EditIssuePage;
