import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const colors = await prisma.color.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, data: colors });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch colors' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, value } = await request.json();

    if (!name || !name.trim() || !value) {
      return NextResponse.json(
        { success: false, error: 'Color name and value are required' },
        { status: 400 }
      );
    }

    const color = await prisma.color.create({
      data: { name: name.trim(), value },
    });

    return NextResponse.json(color, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create color' },
      { status: 500 }
    );
  }
}
