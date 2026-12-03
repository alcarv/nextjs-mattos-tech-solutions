export const dynamic = 'force-dynamic';

export function GET() {
  // The domain challenge is a public proof supplied by the OpenAI plugin portal.
  const token = process.env.OPENAI_APPS_CHALLENGE?.trim() || '6Hmd5EGrTJy6STTTFmM_VvcQomnbJk8Nz4mU7f8mWAo';
  return new Response(token, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}
