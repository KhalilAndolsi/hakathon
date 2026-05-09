import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const sizes = await prisma.size.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, data: sizes });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch sizes' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json();

    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Size name is required' },
        { status: 400 }
      );
    }

    const size = await prisma.size.create({
      data: { name: name.trim() },
    });

    return NextResponse.json(size, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create size' },
      { status: 500 }
    );
  }
}
