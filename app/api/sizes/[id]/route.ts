import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { name } = await request.json();
    const { id } = await params;

    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Size name is required' },
        { status: 400 }
      );
    }

    const size = await prisma.size.update({
      where: { id },
      data: { name: name.trim() },
    });

    return NextResponse.json({ success: true, data: size });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update size' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.size.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete size' },
      { status: 500 }
    );
  }
}
