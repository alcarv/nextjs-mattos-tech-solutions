'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { automationInputLimits, automationInputSchema, diagnoseAutomation, formatAutomationHours } from '@/lib/automation-diagnostic';

export default function AutomationDiagnosticForm() {
  const [result, setResult] = useState<ReturnType<typeof diagnoseAutomation> | null>(null);
  const [error, setError] = useState('');
  const resultRegion = useRef<HTMLDivElement>(null);
  const { minOccurrences, maxOccurrences, minMinutes, maxMinutes } = automationInputLimits;

  useEffect(() => {
    if (result) resultRegion.current?.scrollIntoView({ block: 'nearest' });
  }, [result]);

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const volume = form.elements.namedItem('monthly-occurrences') as HTMLInputElement;
    const minutes = form.elements.namedItem('minutes-per-occurrence') as HTMLInputElement;
    const rules = form.elements.namedItem('process-rules') as HTMLSelectElement;
    const data = form.elements.namedItem('process-data') as HTMLSelectElement;
    const input = automationInputSchema.safeParse({
      ocorrencias_mensais: volume.valueAsNumber,
      minutos_por_ocorrencia: minutes.valueAsNumber,
      regras_claras: rules.value,
      dados_digitais_acessiveis: data.value,
    });

    setError(input.success ? '' : 'Confira o volume mensal e o tempo médio por execução.');
    setResult(input.success ? diagnoseAutomation(input.data) : null);
  }

  return (
    <div className="guide-answer">
      <form className="automation-form" onSubmit={calculate} onChange={() => { setResult(null); setError(''); }}>
        <div className="automation-fields">
          <label htmlFor="monthly-occurrences">Execuções por mês
            <input id="monthly-occurrences" type="number" required min={minOccurrences} max={maxOccurrences} step={1} placeholder="300" />
          </label>
          <label htmlFor="minutes-per-occurrence">Minutos por execução
            <input id="minutes-per-occurrence" type="number" required min={minMinutes} max={maxMinutes} step="any" placeholder="10" />
          </label>
          <label htmlFor="process-rules">O processo tem regras claras?
            <select id="process-rules" defaultValue="nao_sei">
              <option value="nao_sei">Ainda não sei</option>
              <option value="sim">Sim</option>
              <option value="nao">Não</option>
            </select>
          </label>
          <label htmlFor="process-data">Os dados estão acessíveis em formato digital?
            <select id="process-data" defaultValue="nao_sei">
              <option value="nao_sei">Ainda não sei</option>
              <option value="sim">Sim</option>
              <option value="nao">Não</option>
            </select>
          </label>
        </div>
        <button type="submit" className="mts-button mts-button--primary">Calcular diagnóstico</button>
      </form>
      <noscript><p>Para usar a calculadora, habilite o JavaScript ou siga a fórmula abaixo.</p></noscript>
      {error && <p role="alert">{error}</p>}
      <div ref={resultRegion} className="automation-feedback" role="status" aria-live="polite" aria-atomic="true">
        {result && (
          <div className="automation-result">
            <p><strong>{formatAutomationHours(result.monthlyHours)} h/mês</strong> de trabalho no processo hoje</p>
            <h3>{result.label}</h3>
            <p>{result.nextStep}</p>
          </div>
        )}
      </div>
    </div>
  );
}
