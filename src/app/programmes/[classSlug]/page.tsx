import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { academicClassDetails, getClassDetailBySlug } from "@/data/programmes";
import { createPageMetadata } from "@/lib/metadata";
import { ClassDetailView } from "@/components/sections/class-detail-view";

export function generateStaticParams() {
  return academicClassDetails.map((item) => ({
    classSlug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ classSlug: string }>;
}): Promise<Metadata> {
  const { classSlug } = await params;
  const detail = getClassDetailBySlug(classSlug);
  if (!detail) {
    return createPageMetadata("Class Not Found");
  }
  return createPageMetadata(
    `${detail.label} (${detail.stageTitle})`,
    detail.overview
  );
}

export default async function ClassDetailPage({
  params,
}: {
  params: Promise<{ classSlug: string }>;
}) {
  const { classSlug } = await params;
  const detail = getClassDetailBySlug(classSlug);
  if (!detail) {
    notFound();
  }
  return <ClassDetailView detail={detail} />;
}
