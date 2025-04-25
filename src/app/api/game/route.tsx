import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { NextResponse, NextRequest } from 'next/server';

const idSchema = z.number().int().positive();

export async function GET(request: NextRequest) {
  const idParam = request.nextUrl.searchParams.get('id');

  if (!idParam) {
    return NextResponse.json({ message: 'id is required' }, { status: 400 });
  }

  const id = idSchema.safeParse(Number(idParam));

  if (!id.success) {
    return NextResponse.json({ message: 'id must be a positive integer' }, { status: 400 });
  }

  try {
    const game = await prisma.game.findFirst({
      where: {
        id: id.data,
      },
      include: {
        SuccessIdeasGameCards: {
          select: {
            description: true,
            answer_text: true,
          },
        },
        BadIdeasGameCards: {
          select: {
            description: true,
            answer_text: true,
          },
        },
      },
    });

    if (!game) {
      return NextResponse.json({ message: 'No game found' }, { status: 404 });
    }

    const safeResult = {
      id: Number(game.id),
      successIdea: game.SuccessIdeasGameCards,
      wrongIdea: game.BadIdeasGameCards,
    };

    return NextResponse.json(safeResult);

  } catch (error) {
    return NextResponse.json(
      {
        message: `Internal Server Error ${error}`,
        status: 'error'
      },
      { status: 500 }
    );
  }
}
