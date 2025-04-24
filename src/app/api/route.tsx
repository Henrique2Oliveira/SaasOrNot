import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const game = await prisma.game.findFirst();

    if (!game) {
      return NextResponse.json({ message: 'No data found' }, { status: 404 });
    }

    const result = await prisma.game.findFirst({
      select: {
        id: true,
        SuccessIdeasGameCards: {
          select: {
            description: true,
            answer_text: true,
          },
          where: {
            id: game.id_success_idea
          }
        },
        BadIdeasGameCards: {
          select: {
            description: true,
            answer_text: true,
          },
          where: {
            id: game.id_wrong_idea
          }
        }
      }
    });

    // Convert BigInt to Number if needed
    const safeResult = {
      id: Number(result.id),
      successIdea: result.successIdea,
      wrongIdea: result.wrongIdea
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
