# dsh-plugin-guide

**Zuerst die richtigen Fragen stellen: ENTRY, FLOW und BOOST für DeepSeek-Harness-Plugins klären und echte Prüfungen an spezialisierte Werkzeuge delegieren.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · **Deutsch** · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Schnellstart](#schnellstart) · [Konfiguration](#konfiguration) · [FAQ](#faq)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![Echter Screenshot der Plugin-Detailseite von dsh-plugin-guide in der DeepSeek Harness Web UI](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*Echter Screenshot (2026-12-13, DSH `0.3.0-rc.1`): Detailseite Plugins → Installed mit `DSH Plugin Guide` und Komponentenstatus `1 total · 1 running`.*


### Erster Test nach der Installation

> Prüfe den aktuellen Arbeitsbereich kurz mit dsh-plugin-guide und gib eine strukturierte Zusammenfassung aus.

## Überblick

`dsh-plugin-guide` ist die Community-Leitfadenschicht und ein bedarfsgeladener Agent-Skill für die Qualität von DeepSeek-Harness-Plugins und -Erweiterungen: Er strukturiert die drei Ebenen `ENTRY` (Erkennung & Start), `FLOW` (Nutzerreise aus Installation/Konfiguration/Nutzung/Upgrade/Deinstallation) und `BOOST` (Cordis-Best-Practices), Host-Versionsunterschiede sowie Nachweisdisziplin und leitet eigentliche Konformitätsprüfungen an [`dsh-standards`](https://github.com/PerryLink/dsh-standards) weiter.

## Schnellstart

1. `dsh-plugin-guide` in DeepSeek Harness installieren:

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. Einbindungsstatus prüfen:

```sh
# macOS / Linux
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide' -Context 0,2
```

3. Den Skill im Dialog bei Bedarf für ein Ziel-Plugin aufrufen:

```text
Prüfe ./my-plugin mit dsh-plugin-guide: gib zuerst das ENTRY-Urteil und nenne danach die Ebenen mit Status not-run.
```


### Installation über den DSH-Desktop-Marktplatz

Alle PerryLink-Plugins lassen sich im integrierten Marktplatz von DSH Desktop durchsuchen: **Marktplatz → Quellen → Quelle hinzufügen → Einfügen** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Auswählen**. Die Installation durchläuft weiterhin die npm-Identitätsprüfung des Marktplatzes und erfordert Ihre Bestätigung.

## Kernfunktionen

- **Dreistufige Qualitätskarte**: trennt die drei unabhängigen Spuren `ENTRY`, `FLOW` und `BOOST` mit den klaren Regeln `static` ≠ `runtime`, `recognized` ≠ `pass` und `not-run` ≠ `pass`.
- **Klare Rollenverteilung im Ökosystem**: dieses Paket liefert den Leitfaden und das Prüf-Routing; das Ausführungspaket ist [`dsh-standards`](https://github.com/PerryLink/dsh-standards), die Spezifikationsklauseln liegen in `dsh-plugin-spec` und das Projekt-Scaffolding in [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start) (das frühere `dsh-primer` ist aus dieser Rolle verabschiedet).
- **Bedarfsgeladener Skill**: `index.js` liest `SKILL.md` und registriert `dsh-plugin-guide` mit verzeichnisbasiertem `resourceBase`, ohne den dauerhaften System-Prompt aufzublähen.
- **Ohne Build-Schritt**: kein Kompilieren nötig; bei der Deinstallation wird die Registrierung per Cordis-Effect vollständig zurückgenommen.

## Funktionsweise

![Ablauf- und Routing-Diagramm von dsh-plugin-guide](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` lädt `index.js`, entfernt das YAML-Frontmatter aus `SKILL.md` und registriert den Skill unter `ctx.skills` mit `source: bundled`; relative Dokumentlinks im Skill-Text (wie `docs/levels.md` und `docs/release-checklist.md`) werden über das Verzeichnis `resourceBase` aufgelöst und führen den Nutzer für echte Prüfungen zu `npx dsh-standards` oder `dsh-levels`.

## Befehle, Werkzeuge & Schnittstellen

| Einstieg | Typ | Beschreibung |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | Agent-Skill | Bedarfsgeladene Qualitätskarte, Host-Versionsunterschiede und Prüf-Routing |
| `docs/levels.md` | Leitfaden | Die Aufteilung in ENTRY / FLOW / BOOST auf einer Seite |
| `docs/release-checklist.md` | Leitfaden | Selbstprüf-Checkliste vor einer Plugin-Veröffentlichung |

## Konfiguration

Details siehe [docs/configuration.md](docs/configuration.md). Dieses Paket deklariert kein Schemastery-`Config` und liest keine `config.*`-Schlüssel; es wird ausschließlich über die Zeilen `id` und `name` in `cordis.patch.yml` eingebunden.

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Deklarierte Berechtigung**: nur `fs:read` (Lesen von `SKILL.md` und `docs/` im Paket); keine Netzwerkanfragen, keine Ausführung externer Befehle.
- **Keine offizielle Zertifizierung oder Bewertung**: dieses Paket ist ein Community-Leitfaden und Prüf-Router; es vergibt weder Zertifikate noch Punkte oder Rankings. Für aktuelle API-Signaturen gilt das in DSH enthaltene `dsh-doc`.

## Kompatibilität

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Keine Runtime-Abhängigkeiten · Zuletzt geprüft `dsh-v0.4.0-rc.1` (2026-12-27)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Kumulierte npm-Downloads: **46,504** (2026-08-16 bis 2026-12-21, [offizielle API-Prüfung](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide); offizielle npm-Zählung inkl. CI/Mirrors/Crawler)
<!-- /automd:npm-downloads -->

## Erweiterung & Vertiefung

- Gemeinsam mit `dsh-standards` für statische ENTRY-Erkennung oder dreistufiges Audit einsetzen:

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## FAQ

- **Wohin sind das Scaffolding und die `dsh-plugin-dev`-CLI umgezogen?** Das Projekt-Scaffolding liegt jetzt in [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start) (das frühere `dsh-primer` ist aus dieser Rolle verabschiedet), die Konformitätsprüfungen in [`dsh-standards`](https://github.com/PerryLink/dsh-standards); dieses Paket konzentriert sich auf den Leitfaden.
- **Verlangsamt die Installation den alltäglichen Gesprächskontext?** Nein, der Skill wird erst bei Auslösung oder direkter Nennung geladen.
- **Warum darf `not-run` nicht als `pass` gewertet werden?** Die Nachweisregel verlangt für jedes `pass` Befehl, Artefakt, Umgebung und Datum; nicht ausgeführte Ebenen müssen auf `not-run` bleiben.

## Ökosystem & Interoperabilität

`dsh-plugin-guide` gehört zur PerryLink-DSH-Plugin-Familie und arbeitet mit `dsh-standards`, `dsh-primer` und `dsh-clinic` zusammen; das vollständige Verzeichnis aller 99 Plugins steht in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```sh
npm test
npm run check
```

Lizenz: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
