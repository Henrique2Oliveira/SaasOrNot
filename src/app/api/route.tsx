import { prisma } from '@/lib/prisma';
import { NextResponse, NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const id = parseInt(request.nextUrl.searchParams.get('id') || '1', 10);

  try {
    const game = await prisma.game.findFirst({
      where: {
        id,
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
      return NextResponse.json({ message: 'No game found with the given ID' }, { status: 404 });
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