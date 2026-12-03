import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { automationDiagnosticPath } from '@/lib/automation-diagnostic';
import { BUSINESS_EMAIL, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Condições de uso do diagnóstico de automação',
  description: 'Condições para usar a calculadora de esforço mensal da Mattos Tech Solutions no site ou por meio do conector MCP.',
  path: `${automationDiagnosticPath}/condicoes-de-uso`,
});

export default function AutomationTermsPage() {
  return (
    <div className="mts-service-page">
      <Header />
      <main id="conteudo" className="value-section guide-page">
        <article className="mts-container guide-article">
          <h1>Condições de uso do diagnóstico de automação</h1>
          <p>O diagnóstico da Mattos Tech Solutions é uma ferramenta gratuita para estimar o tempo de trabalho manual e orientar uma avaliação inicial de automação. O cálculo usa os valores informados, e o próximo passo depende das condições do processo.</p>
          <p>Antes de decidir sobre um investimento, confira os dados com a equipe responsável e valide o impacto em um piloto. A estimativa representa o esforço atual. A economia possível depende do que a solução consegue automatizar e do trabalho restante.</p>
          <p>Use números agregados e informações que você tem autorização para compartilhar. Quando usar o conector em um assistente, o serviço escolhido também processa a sua conversa de acordo com as próprias condições.</p>
          <p>Para dúvidas sobre o diagnóstico ou o tratamento de dados, escreva para <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a> ou consulte a <Link href="/politica-de-privacidade">política de privacidade</Link>.</p>
          <Link href={automationDiagnosticPath}>Voltar ao diagnóstico</Link>
        </article>
      </main>
      <Footer />
    </div>
  );
}
