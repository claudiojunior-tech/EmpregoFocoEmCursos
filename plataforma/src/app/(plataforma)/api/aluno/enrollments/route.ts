import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { percentuais } from "@/lib/progresso";

export async function GET() {
 const session = await getServerSession(authOptions);

 if (!session?.user?.id) {
 return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
 }

 const enrollments = await prisma.enrollment.findMany({
 where: { userId: session.user.id },
 include: {
 course: {
 select: {
 id: true,
 title: true,
 hours: true,
 category: true,
 icon: true,
 image: true,
 slug: true,
 },
 },
 },
 orderBy: { enrolledAt: "desc" },
 });

 const mapa = await percentuais(
 enrollments.map((e) => ({ userId: session.user.id, slug: e.course.slug }))
 ).catch(() => new Map<string, number>());
 return NextResponse.json(
 enrollments.map((e) => ({ ...e, progresso: mapa.get(`${session.user.id}|${e.course.slug}`) ?? null }))
 );
}