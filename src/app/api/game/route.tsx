import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { NextResponse, NextRequest } from 'next/server';

const idSchema = z.number().int().positive();

export async function GET(request: NextRequest) {

  const idParam = request.nextUrl.searchParams.get('id');
  const id = idSchema.safeParse(Number(idParam));

  if (!idParam) {
    return NextResponse.json({ message: 'id is required' }, { status: 400 });
  }
  if (!id.success) {
    return NextResponse.json({ message: 'wrong id, it must be a number' }, { status: 400 });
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
    console.log(game);
    if (!game) {
      return NextResponse.json({ message: 'No game found, reset the game' }, { status: 404 });
    }

    const safeResult = {
      id: Number(game.id),
      successIdea: game.SuccessIdeasGameCards,
      wrongIdea: game.BadIdeasGameCards,
      percent: game.percent,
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

