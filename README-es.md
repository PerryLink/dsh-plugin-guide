# dsh-plugin-guide

**Haz primero las preguntas correctas: aclara ENTRY, FLOW y BOOST para complementos de DeepSeek Harness y redirige las comprobaciones reales a herramientas dedicadas.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · **Español** · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Inicio rápido](#inicio-rápido) · [Configuración](#configuración) · [Preguntas frecuentes](#preguntas-frecuentes)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![dsh-plugin-guide real plugin detail screenshot in DeepSeek Harness Web UI](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*Captura real (2026-12-13, DSH `0.3.0-rc.1`): página de detalles Plugins → Installed mostrando `DSH Plugin Guide` con `1 total · 1 running`.*

## Descripción general

`dsh-plugin-guide` es la capa de guía comunitaria y habilidad de agente bajo demanda para la calidad de complementos de DeepSeek Harness. Traza el mapa de `ENTRY` (reconocimiento y arranque), `FLOW` (recorridos de instalación/configuración/uso/actualización/desinstalación) y `BOOST` (buenas prácticas de Cordis), documenta diferencias entre versiones del host y disciplina de evidencias, y dirige las comprobaciones ejecutables de conformidad a [`dsh-standards`](https://github.com/PerryLink/dsh-standards).

## Inicio rápido

1. Instala `dsh-plugin-guide` en tu perfil de DeepSeek Harness:

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. Verifica la fila montada:

```sh
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide'
```

3. Invoca la habilidad bajo demanda en una sesión para revisar un complemento:

```text
Review ./my-plugin with dsh-plugin-guide: give the ENTRY status first and list which layers remain not-run.
```

## Capacidades principales

- **Mapa de calidad de tres pistas**: Mantiene separados `ENTRY`, `FLOW` y `BOOST` y exige disciplina de evidencias (`static` ≠ `runtime`, `recognized` ≠ `pass`, `not-run` ≠ `pass`).
- **Límites claros entre paquetes**: La guía y el enrutamiento viven aquí; las comprobaciones ejecutables viven en [`dsh-standards`](https://github.com/PerryLink/dsh-standards), las cláusulas de especificación en `dsh-plugin-spec` y el andamiaje/herramientas CLI en [`dsh-primer`](https://github.com/PerryLink/dsh-primer).
- **Habilidad integrada bajo demanda**: Registra `SKILL.md` con un `resourceBase` de directorio para cargarse solo cuando se solicita sin inflar los prompts del sistema.
- **Sin paso de compilación**: Distribuye `index.js`, `SKILL.md` y `docs/` directamente y se desregistra limpiamente al desinstalar.

## Cómo funciona

![dsh-plugin-guide assembly and routing diagram](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` monta `index.js`, que elimina el frontmatter YAML de `SKILL.md` y registra `dsh-plugin-guide` en `ctx.skills` con un `resourceBase` de directorio que resuelve enlaces `./docs/...` y dirige los comandos de verificación a `dsh-standards`.

## Comandos, herramientas e interfaz

| Entrada | Tipo | Descripción |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | Habilidad de agente | Mapa de calidad bajo demanda, diferencias de versión del host y enrutador de comprobaciones |
| `docs/levels.md` | Documento de guía | Resumen de una página de ENTRY / FLOW / BOOST |
| `docs/release-checklist.md` | Documento de guía | Lista de autocomprobación previa al lanzamiento de complementos |

## Configuración

Consulta [docs/configuration.md](docs/configuration.md). Este paquete no declara ningún `Config` de Schemastery ni lee claves `config.*`; solo aplica la fila de `cordis.patch.yml` (`id` / `name`).

## Límites de seguridad, permisos y limitaciones conocidas

- **Capacidad declarada**: Solo `fs:read` (lee `SKILL.md` y `docs/` incluidos); cero llamadas de red y cero ejecución de subprocesos.
- **Guía comunitaria, no certificación**: No emite certificaciones, puntuaciones ni clasificaciones; consulta `dsh-doc` oficial para firmas de API del host en vivo.

## Compatibilidad

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero runtime dependencies · Last verified on `dsh-v0.4.0-rc.1` (2026-12-27)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **46,504** (2026-08-16 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Combínalo con `dsh-standards` para auditorías ejecutables de ENTRY y de tres pistas:

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## Preguntas frecuentes

- **¿Dónde se movieron el generador de andamiaje y la CLI `dsh-plugin-dev`?** Desde `0.4.0`, viven en [`dsh-primer`](https://github.com/PerryLink/dsh-primer); este paquete se centra en la guía.
- **¿Añade tokens a cada conversación?** No; la habilidad se carga solo cuando se invoca.
- **¿Por qué no puede notificarse `not-run` como `pass`?** Las reglas de evidencia exigen comando, artefacto, entorno y fecha para cada `pass`.

## Ecosistema e interoperabilidad

`dsh-plugin-guide` forma parte de la familia de complementos PerryLink DSH junto con `dsh-standards`, `dsh-primer` y `dsh-clinic`. Consulta [docs/family.md](docs/family.md) para ver el catálogo completo de 99 complementos.

## Desarrollo y licencia

```sh
npm test
npm run check
```

Licencia: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
