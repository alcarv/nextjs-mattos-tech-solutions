# Publicação do diagnóstico de automação

O servidor MCP usa Streamable HTTP em `https://mattostechsolutions.com/mcp` e oferece a ferramenta pública `diagnosticar_automacao` sem login. A ferramenta calcula horas com os números recebidos e usa as informações sobre regras e acesso aos dados para sugerir o próximo passo. Ela não solicita cadastro nem cria registros.

## Testar

1. Suba o site e conecte o [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector) em modo Streamable HTTP a `http://localhost:3000/mcp` ou ao endereço HTTPS do ambiente publicado.
2. Liste as ferramentas e chame `diagnosticar_automacao` com `{"ocorrencias_mensais":300,"minutos_por_ocorrencia":10}`. O resultado esperado é `horas_mensais: 50` e um link para a calculadora.
3. Verifique se o link abre `/diagnostico-automacao`, preserva a campanha `diagnostico_automacao_mcp` e se o botão do WhatsApp dispara `contact_click` com `contact_location: automation_diagnostic` no Tag Assistant. O envio bem-sucedido do formulário da consultoria usa `generate_lead`. No GA4, se o contêiner encaminhar esses eventos, use a campanha da sessão para atribuir o contato. Os dois assistentes compartilham a campanha do conector.

## Preparar o ZIP do ChatGPT

Execute na raiz do repositório. O pacote reutiliza o ícone oficial do site.

```sh
plugin_dir=$(mktemp -d)
mkdir "$plugin_dir/assets"
cp docs/plugins/diagnostico-automacao/plugin.json docs/plugins/diagnostico-automacao/mcp.json "$plugin_dir/"
cp public/icon-512.png "$plugin_dir/assets/icon.png"
(cd "$plugin_dir" && zip diagnostico-automacao-mattos.zip plugin.json mcp.json assets/icon.png)
printf '%s\n' "$plugin_dir/diagnostico-automacao-mattos.zip"
```

## Enviar aos diretórios

- **ChatGPT.** Carregue o ZIP no [portal de plugins](https://platform.openai.com/plugins) usando a identidade verificada da empresa. Ao conectar o servidor, coloque o token de verificação disponibilizado pelo portal em `OPENAI_APPS_CHALLENGE` no ambiente de produção. A OpenAI lê `/.well-known/openai-apps-challenge`. Adicione o link acessível de um vídeo demonstrando o uso no ChatGPT. O pacote já inclui cinco casos de teste positivos e três negativos. Envie para revisão e publique após a aprovação. [Guia da OpenAI](https://developers.openai.com/plugins/deploy/submission)
- **Claude.** No Claude, adicione o servidor por URL como conector personalizado e valide o uso em conversa. No [portal de conectores](https://claude.ai/directory/manage), escolha **MCP connector**, use o mesmo endpoint e forneça o ícone, a página `/diagnostico-automacao` como documentação, o contato `contato@mattostechsolutions.com` e a página `/politica-de-privacidade`. [Guia da Anthropic](https://claude.com/docs/connectors/building/submission)
