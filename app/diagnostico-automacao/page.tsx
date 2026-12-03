import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AutomationDiagnosticForm from '@/components/AutomationDiagnosticForm';
import { automationDiagnosticDescription, automationDiagnosticPath, automationDiagnosticTitle, automationGuidePath } from '@/lib/automation-diagnostic';
import { whatsappLink } from '@/lib/contact';
import { absoluteUrl, breadcrumbJsonLd, createPageMetadata, safeJsonLd, SITE_URL } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: automationDiagnosticTitle,
  description: automationDiagnosticDescription,
  path: automationDiagnosticPath,
});

export default function AutomationDiagnosticPage() {
  const url = absoluteUrl(automationDiagnosticPath);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: automationDiagnosticTitle,
        description: automationDiagnosticDescription,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${SITE_URL}/#organization` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Guias', path: '/guias' },
        { name: automationDiagnosticTitle, path: automationDiagnosticPath },
      ]),
    ],
  };

  return (
    <div className="mts-service-page">
      <Header />
      <main id="conteudo" className="value-section guide-page automation-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
        <article className="mts-container guide-article">
          <nav aria-label="Caminho de navegação">
            <Link href="/">Início</Link><span aria-hidden="true">/</span><Link href="/guias">Guias</Link>
          </nav>
          <header className="value-heading">
            <h1>{automationDiagnosticTitle}</h1>
            <p>{automationDiagnosticDescription}</p>
          </header>

          <AutomationDiagnosticForm />

          <section aria-labelledby="metodo">
            <h2 id="metodo">Como calcular o esforço manual mensal?</h2>
            <p>Multiplique o número de execuções mensais pelo tempo médio em minutos e divida por 60. Por exemplo, cadastrar 300 pedidos por mês a 10 minutos cada ocupa 50 horas mensais. Inclua conferência e retrabalho ao medir o tempo de cada execução.</p>
            <p>Use esse número como referência. Em um piloto, compare o esforço antes e depois, incluindo revisão, exceções e manutenção. <Link href={automationGuidePath}>Veja como escolher o primeiro processo para automatizar.</Link></p>
          </section>

          <section aria-labelledby="conectores">
            <h2 id="conectores">Como funciona no ChatGPT e no Claude?</h2>
            <p>Quando conectado ao servidor MCP da Mattos Tech Solutions, o assistente pode calcular o diagnóstico na conversa com o volume mensal e o tempo médio que você informar. Se souber, diga também se o processo tem regras claras e dados digitais acessíveis.</p>
            <p>O diagnóstico usa números e respostas de seleção. A calculadora do site roda no navegador, e o conector recebe os campos necessários para calcular o resultado. Consulte as <Link href={`${automationDiagnosticPath}/condicoes-de-uso`}>condições de uso</Link> e a <Link href="/politica-de-privacidade">política de privacidade</Link>.</p>
          </section>

          <section aria-labelledby="fluxo-revendas">
            <h2 id="fluxo-revendas">Como isso se aplica a uma revenda de veículos?</h2>
            <p>No <Link href="/produtos#mattos-auto">Mattos Auto</Link>, estoque, preparação, negociação e financeiro fazem parte do mesmo fluxo. Se a equipe lança os mesmos dados do veículo em sistemas separados, um primeiro passo é medir o tempo dessas digitações e mapear onde a informação precisa chegar.</p>
          </section>

          <aside className="guide-answer" aria-labelledby="conversar">
            <h2 id="conversar">Quer avaliar um processo da sua empresa?</h2>
            <p>Converse com a Mattos Tech Solutions sobre o fluxo, os sistemas envolvidos e o que testar primeiro.</p>
            <a
              className="mts-button mts-button--primary"
              href={whatsappLink('Olá! Usei o diagnóstico de automação e gostaria de avaliar um processo da minha empresa.')}
              target="_blank"
              rel="noopener noreferrer"
              data-service-interest="/consultoria-ti"
              data-contact-location="automation_diagnostic"
            >
              Conversar sobre automação
            </a>
            <Link className="value-link" href="/consultoria-ti#contact" data-contact-location="automation_diagnostic">Conhecer a consultoria ou enviar uma mensagem</Link>
          </aside>
        </article>
      </main>
      <Footer />
    </div>
  );
}
