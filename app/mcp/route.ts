import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import { automationDiagnosticPath, automationInputSchema, diagnoseAutomation, formatAutomationHours } from '@/lib/automation-diagnostic';
import { absoluteUrl, SITE_URL } from '@/lib/seo';

const allowedOrigins = new Set([
  new URL(SITE_URL).origin,
  'https://chatgpt.com',
  'https://chat.openai.com',
  'https://claude.ai',
]);

const diagnosticUrl = new URL(absoluteUrl(automationDiagnosticPath));
diagnosticUrl.search = new URLSearchParams({
  utm_source: 'mattos_mcp',
  utm_medium: 'assistant',
  utm_campaign: 'diagnostico_automacao_mcp',
}).toString();

function createServer() {
  const server = new McpServer({ name: 'mattos-diagnostico-automacao', version: '1.0.0' });
  server.registerTool('diagnosticar_automacao', {
    title: 'Diagnosticar automação de um processo',
    description: 'Estima as horas mensais que uma tarefa repetitiva ocupa hoje e sugere o que validar antes de automatizar. Use somente quando o volume mensal e o tempo médio em minutos forem informados ou puderem ser calculados com os dados do usuário. Peça os valores se faltarem. A estimativa representa esforço atual, não economia projetada.',
    inputSchema: automationInputSchema,
    outputSchema: z.object({
      horas_mensais: z.number(),
      recomendacao: z.string(),
      proximo_passo: z.string(),
      metodologia_url: z.string().url(),
    }),
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    _meta: { securitySchemes: [{ type: 'noauth' }] },
  }, (input) => {
    const result = diagnoseAutomation(input);
    const url = diagnosticUrl.href;
    return {
      structuredContent: {
        horas_mensais: result.monthlyHours,
        recomendacao: result.label,
        proximo_passo: result.nextStep,
        metodologia_url: url,
      },
      content: [{
        type: 'text',
        text: [
          `Esforço manual atual estimado: ${formatAutomationHours(result.monthlyHours)} h/mês.`,
          `${result.label}. ${result.nextStep}`,
          `[Metodologia e calculadora da Mattos Tech Solutions](${url})`,
        ].join('\n\n'),
      }],
    };
  });
  return server;
}

function withResponseHeaders(response: Response) {
  response.headers.set('Cache-Control', 'no-store');
  response.headers.set('X-Robots-Tag', 'noindex');
  return response;
}

async function handleRequest(request: Request) {
  const origin = request.headers.get('origin');
  if (origin !== null && !allowedOrigins.has(origin)) {
    return withResponseHeaders(Response.json({
      jsonrpc: '2.0',
      error: { code: -32000, message: 'Origin not allowed.' },
    }, { status: 403 }));
  }

  if (request.method !== 'POST') {
    return withResponseHeaders(new Response(null, { status: 405, headers: { Allow: 'POST' } }));
  }

  // Each request is independent, including when the platform runs it in a fresh instance.
  const server = createServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    enableJsonResponse: true,
    maxRequestBodySize: 16 * 1024,
  });

  try {
    await server.connect(transport);
    return withResponseHeaders(await transport.handleRequest(request));
  } finally {
    await server.close();
  }
}

export { handleRequest as POST, handleRequest as GET, handleRequest as DELETE };
