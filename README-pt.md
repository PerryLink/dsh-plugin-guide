# dsh-plugin-guide

**Faça primeiro as perguntas certas: esclareça ENTRY, FLOW e BOOST para plugins do DeepSeek Harness e encaminhe as verificações reais para ferramentas dedicadas.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · **Português** · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Início rápido](#início-rápido) · [Configuração](#configuração) · [Perguntas frequentes](#perguntas-frequentes)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![dsh-plugin-guide real plugin detail screenshot in DeepSeek Harness Web UI](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*Captura real (2026-12-13, DSH `0.3.0-rc.1`): página de detalhes Plugins → Installed mostrando `DSH Plugin Guide` com `1 total · 1 running`.*

## Visão geral

`dsh-plugin-guide` é a camada de orientação comunitária e habilidade de agente sob demanda para qualidade de plugins do DeepSeek Harness. Ele mapeia `ENTRY` (reconhecimento e inicialização), `FLOW` (jornadas de instalação/configuração/uso/atualização/desinstalação) e `BOOST` (boas práticas do Cordis), documenta diferenças entre versões do host e disciplina de evidências, e encaminha verificações executáveis de conformidade para [`dsh-standards`](https://github.com/PerryLink/dsh-standards).

## Início rápido

1. Instale `dsh-plugin-guide` no seu perfil DeepSeek Harness:

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. Verifique a linha montada:

```sh
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide'
```

3. Invoque a habilidade sob demanda em uma sessão para revisar um plugin:

```text
Review ./my-plugin with dsh-plugin-guide: give the ENTRY status first and list which layers remain not-run.
```

## Recursos principais

- **Mapa de qualidade em três trilhas**: Mantém `ENTRY`, `FLOW` e `BOOST` distintos e impõe disciplina de evidências (`static` ≠ `runtime`, `recognized` ≠ `pass`, `not-run` ≠ `pass`).
- **Limites claros entre pacotes**: Orientação e roteamento vivem aqui; verificações executáveis vivem em [`dsh-standards`](https://github.com/PerryLink/dsh-standards), cláusulas de especificação em `dsh-plugin-spec` e scaffolding/ferramentas CLI em [`dsh-primer`](https://github.com/PerryLink/dsh-primer).
- **Habilidade integrada sob demanda**: Registra `SKILL.md` com um `resourceBase` de diretório para carregar apenas quando solicitado, sem inflar prompts do sistema.
- **Sem etapa de build**: Distribui `index.js`, `SKILL.md` e `docs/` diretamente e remove o registro de forma limpa na desinstalação.

## Como funciona

![dsh-plugin-guide assembly and routing diagram](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` monta `index.js`, que remove o frontmatter YAML de `SKILL.md` e registra `dsh-plugin-guide` em `ctx.skills` com um `resourceBase` de diretório que resolve links `./docs/...` e roteia comandos de verificação para `dsh-standards`.

## Comandos, ferramentas e interface

| Entrada | Tipo | Descrição |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | Habilidade de agente | Mapa de qualidade sob demanda, diferenças de versão do host e roteador de verificações |
| `docs/levels.md` | Documento guia | Visão geral em uma página de ENTRY / FLOW / BOOST |
| `docs/release-checklist.md` | Documento guia | Lista de autoverificação pré-lançamento de plugins |

## Configuração

Consulte [docs/configuration.md](docs/configuration.md). Este pacote não declara nenhum `Config` do Schemastery e não lê chaves `config.*`; apenas a linha de `cordis.patch.yml` (`id` / `name`) se aplica.

## Limites de segurança, permissões e limitações conhecidas

- **Capacidade declarada**: Somente `fs:read` (lê `SKILL.md` e `docs/` incluídos); zero chamadas de rede e zero execução de subprocessos.
- **Guia comunitário, não certificação**: Não emite certificações, notas ou rankings; consulte `dsh-doc` oficial para assinaturas de API do host em tempo real.

## Compatibilidade

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero runtime dependencies · Last verified on `dsh-v0.4.0-rc.1` (2026-12-27)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **46,504** (2026-08-16 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Combine com `dsh-standards` para auditorias executáveis de ENTRY e de três trilhas:

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## Perguntas frequentes

- **Para onde foram o scaffolder e a CLI `dsh-plugin-dev`?** Desde `0.4.0`, eles vivem em [`dsh-primer`](https://github.com/PerryLink/dsh-primer); este pacote concentra-se em orientação.
- **Ele adiciona tokens a cada conversa?** Não; a habilidade carrega apenas quando invocada.
- **Por que `not-run` não pode ser relatado como `pass`?** As regras de evidência exigem comando, artefato, ambiente e data para cada `pass`.

## Ecossistema e interoperabilidade

`dsh-plugin-guide` faz parte da família de plugins PerryLink DSH ao lado de `dsh-standards`, `dsh-primer` e `dsh-clinic`. Consulte [docs/family.md](docs/family.md) para o catálogo completo de 99 plugins.

## Desenvolvimento e licença

```sh
npm test
npm run check
```

Licença: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
