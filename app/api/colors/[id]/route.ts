import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { name, value } = await request.json();
    const { id } = await params;

    if (!name || !name.trim() || !value) {
      return NextResponse.json(
        { success: false, error: 'Color name and value are required' },
        { status: 400 }
      );
    }

    const color = await prisma.color.update({
      where: { id },
      data: { name: name.trim(), value },
    });

    return NextResponse.json({ success: true, data: color });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update color' },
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

    await prisma.color.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete color' },
      { status: 500 }
    );
  }
}
