import { z } from 'zod';

export const automationDiagnosticPath = '/diagnostico-automacao';
export const automationGuidePath = '/guias/automatizar-processos-empresa';
export const automationDiagnosticTitle = 'Diagnóstico de Automação para Empresas';
export const automationDiagnosticDescription = 'Calcule quantas horas um processo manual ocupa por mês e descubra o que validar antes de testar uma automação na sua empresa.';

export const automationInputLimits = {
  minOccurrences: 1,
  maxOccurrences: 1_000_000,
  minMinutes: 0.01,
  maxMinutes: 1_440,
} as const;

const answers = ['sim', 'nao', 'nao_sei'] as const;
const { minOccurrences, maxOccurrences, minMinutes, maxMinutes } = automationInputLimits;

export const automationInputSchema = z.object({
  ocorrencias_mensais: z.number().int().min(minOccurrences).max(maxOccurrences)
    .describe('Quantas vezes a tarefa acontece em um mês típico. Informe um número inteiro.'),
  minutos_por_ocorrencia: z.number().finite().min(minMinutes).max(maxMinutes)
    .describe('Tempo médio em minutos por execução, incluindo conferência e retrabalho quando aplicável.'),
  regras_claras: z.enum(answers).optional()
    .describe('Use sim se o fluxo tem etapas e regras claras. Use nao ou nao_sei conforme informado, ou omita quando desconhecido.'),
  dados_digitais_acessiveis: z.enum(answers).optional()
    .describe('Use sim se os dados já estão em formato digital e podem ser acessados com permissão. Use nao ou nao_sei conforme informado, ou omita quando desconhecido.'),
}).strict();

type AutomationInput = z.infer<typeof automationInputSchema>;

const recommendations = {
  pilot: {
    label: 'Delimite um piloto',
    nextStep: 'Escolha uma etapa do fluxo, teste com uma amostra representativa e combine como tratar exceções e retomar o processo manual se houver falha.',
  },
  rules: {
    label: 'Organize as regras do processo',
    nextStep: 'Mapeie as etapas, o responsável e as exceções mais frequentes. Valide as regras com quem executa a tarefa antes de escolher uma ferramenta.',
  },
  data: {
    label: 'Verifique como acessar os dados',
    nextStep: 'Identifique onde os dados estão, quem pode autorizar o acesso e se há uma API ou exportação. Confira a qualidade de uma amostra antes de integrar os sistemas.',
  },
  mapping: {
    label: 'Confirme as condições do processo',
    nextStep: 'Acompanhe uma amostra de execuções. Anote as regras, as exceções, os sistemas envolvidos e como acessar os dados antes de decidir se vale testar uma automação.',
  },
} as const;

export function diagnoseAutomation(input: AutomationInput) {
  const monthlyHours = input.ocorrencias_mensais * input.minutos_por_ocorrencia / 60;
  const { regras_claras: rules, dados_digitais_acessiveis: data } = input;
  let recommendation: (typeof recommendations)[keyof typeof recommendations] = recommendations.mapping;

  if (rules === 'nao') recommendation = recommendations.rules;
  else if (data === 'nao') recommendation = recommendations.data;
  else if (rules === 'sim' && data === 'sim') recommendation = recommendations.pilot;

  return { monthlyHours, ...recommendation };
}

const decimal = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });

export function formatAutomationHours(hours: number) {
  return hours < 0.01 ? '< 0,01' : decimal.format(hours);
}
