# MUCGPT em português do Brasil (BBSIA)

> Documentação em português: este arquivo. O [README.md](README.md) original permanece como referência do projeto upstream.

Esta é uma **adaptação em português do Brasil (pt-BR)** do [MUCGPT](https://github.com/it-at-m/mucgpt), plataforma aberta de assistentes de IA generativa criada pela **Landeshauptstadt München / it@M** (cidade de Munique). A adaptação destina-se à **gestão pública brasileira**, no contexto **BBSIA / LIIA-Enap**.

O código original, a licença **MIT** e os avisos de copyright da cidade de Munique foram preservados. Consulte [LICENSE](LICENSE).

## O que o MUCGPT faz

O MUCGPT é uma interface web para modelos de linguagem (LLMs) voltada à administração pública. As pessoas usuárias conversam com um sistema capaz de:

- usar ferramentas, inclusive servidores MCP;
- trabalhar em uma área de trabalho compartilhada (canvas) para redigir documentos;
- criar e compartilhar **assistentes**, isto é, configurações reutilizáveis com instruções próprias e ferramentas habilitadas.

Nesta adaptação, a interface padrão está em **português do Brasil**, com linguagem simples de serviço público. Continuam disponíveis os idiomas originais: alemão, inglês, bávaro, francês e ucraniano.

## Créditos e licença

- Projeto original: [it-at-m/mucgpt](https://github.com/it-at-m/mucgpt)
- Copyright: `Copyright (c) 2026 Landeshauptstadt München`
- Licença: [MIT](LICENSE)

Esta adaptação **não substitui** os créditos upstream. Qualquer redistribuição deve manter o aviso de copyright e o texto da licença MIT.

## Como instalar e rodar localmente com Docker/Compose

O diretório [`stack/`](stack/) contém o Compose para desenvolvimento e demonstração local. **Não use essa pilha, sem endurecimento, em produção.**

### Pré-requisitos

- Docker ou Podman com Compose
- Um modelo de linguagem acessível (API compatível com OpenAI, Ollama, vLLM ou gateway institucional)
- Entrada `keycloak` no arquivo `hosts`, apontando para a máquina que executa a pilha

No Linux:

```bash
echo "127.0.0.1 keycloak" | sudo tee -a /etc/hosts
```

### Passos

```bash
cd stack
cp .env.example .env
cp core.config.yaml.example core.config.yaml
cp assistant.config.yaml.example assistant.config.yaml
```

Informe a chave do provedor em `.env` **antes** da primeira subida:

```bash
echo 'MUCGPT_CORE_PROVIDERS__MY_GATEWAY__API_KEY=sk-sua-chave' >> .env
```

Edite `core.config.yaml` com o endpoint e o modelo. Em seguida:

```bash
docker compose up -d
```

Se usar Podman, consulte [`stack/README.md`](stack/README.md). O Compose original foi pensado para Podman rootless; no Docker pode ser necessário ajustar volumes do Postgres, como descrito nesse README.

Acesse:

| Serviço | URL | Credenciais de demonstração |
| --- | --- | --- |
| MUCGPT | http://localhost:8083 | `demo-user` / `mucgpt` |
| MUCGPT (admin) | http://localhost:8083 | `demo-admin` / `mucgpt` |
| Keycloak | http://localhost:8100 | `admin` / `admin` |

Essas credenciais são só para o ambiente local isolado.

## Conectar modelos locais ou APIs compatíveis

O serviço principal aceita provedores `openai` (API compatível) e `azure`. Há exemplos prontos:

- Ollama: [`stack/core.config.ollama.yaml.example`](stack/core.config.ollama.yaml.example)
- vLLM: [`stack/core.config.vllm.yaml.example`](stack/core.config.vllm.yaml.example)
- Gateway compatível com OpenAI: [`stack/core.config.openai-compatible.yaml.example`](stack/core.config.openai-compatible.yaml.example)

Exemplo mínimo para Ollama no host:

```yaml
providers:
  ollama:
    type: "openai"
    endpoint: "http://host.docker.internal:11434/v1"
models:
  - provider: "ollama"
    id: "llama3.1"
    model_info:
      auto_enrich_from_model_info_endpoint: false
      max_output_tokens: 4096
      max_input_tokens: 8192
```

A chave, mesmo quando for só um valor local, deve ir para variável de ambiente:

```bash
MUCGPT_CORE_PROVIDERS__OLLAMA__API_KEY=ollama
```

Não grave chaves reais em `config.yaml` nem no Git.

## Exemplos para órgãos públicos brasileiros

Há assistentes de exemplo em [`examples/assistants/`](examples/assistants/):

- [Atendimento ao cidadão](examples/assistants/atendimento-ao-cidadao.json)
- [Resumo de documentos](examples/assistants/resumo-de-documentos.json)
- [Redação administrativa](examples/assistants/redacao-administrativa.json)

Eles usam linguagem simples e pedem revisão humana. Importe o JSON pela função de importação de assistentes da interface, ou use o conteúdo como ponto de partida.

Os prompts padrão da plataforma também foram localizados para português do Brasil, com regras de dados pessoais, honestidade e uso da área de trabalho.

## Cuidados de LGPD

O MUCGPT pode processar textos, documentos e histórico de conversas. Em um órgão público brasileiro:

1. **Não envie dados pessoais desnecessários** a modelos externos. Prefira modelo local ou infraestrutura própria quando o conteúdo for sensível.
2. **Classifique documentos** e respeite as regras internas de sigilo antes do upload.
3. **Revise respostas** antes de usar em atendimento, processo ou publicação. O modelo pode errar.
4. **Defina retenção** de conversas, documentos e logs de acordo com a política do órgão e a LGPD.
5. **Controle acesso** com o provedor de identidade (SSO) e perfis de uso/administração.
6. **Registre a base legal** e o fluxo de dados se houver operador externo de LLM.
7. **Evite reutilizar** as senhas de demonstração fora do laboratório local.

A ferramenta de simplificação e os tutoriais ajudam na linguagem simples, mas não substituem a análise jurídica ou de proteção de dados do órgão.

## Desenvolvimento

Frontend:

```bash
cd mucgpt-frontend
npm ci
npm run dev
```

Serviços Python (em cada pasta do serviço):

```bash
uv sync --all-extras
uv run pytest
```

Teste de integridade das traduções pt-BR:

```bash
cd mucgpt-frontend
npm test -- src/i18n.pt-BR.test.ts
```

## Documentação original

A documentação completa do produto upstream está em [mucgpt.oss.muenchen.de](https://mucgpt.oss.muenchen.de/) e na pasta [`docs/`](docs/). Os detalhes de configuração, SSO, MCP e operação continuam válidos nesta adaptação.
