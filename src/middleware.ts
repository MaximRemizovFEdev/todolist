import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Логируем только в dev режиме
  if (process.env.NODE_ENV === 'development') {
    console.log('🟢 dev mode - middleware');
    console.log(`📍 ${request.method} ${request.nextUrl.pathname}`);
  }

  // Продолжаем обработку запроса
  return NextResponse.next();
}