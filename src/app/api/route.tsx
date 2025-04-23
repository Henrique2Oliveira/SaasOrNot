import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';

export async function GET() {
  try {
    return NextResponse.json(
      { 
        message: 'Hello from the API!',
        status: 'success' 
      }, 
      { status: 200 }
    );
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