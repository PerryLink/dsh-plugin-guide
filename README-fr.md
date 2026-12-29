# dsh-plugin-guide

**Posez d'abord les bonnes questions : clarifiez ENTRY, FLOW et BOOST pour les plugins DeepSeek Harness et confiez les vérifications réelles aux outils dédiés.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · **Français** · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Démarrage rapide](#démarrage-rapide) · [Configuration](#configuration) · [FAQ](#faq)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![Capture d'écran réelle de dsh-plugin-guide dans l'interface Web DeepSeek Harness](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*Capture réelle (2026-12-13, DSH `0.3.0-rc.1`) : page de détail Plugins → Installed affichant `DSH Plugin Guide` avec `1 total · 1 running`.*


### Premier essai après installation

> Utilisez dsh-plugin-guide pour effectuer un contrôle rapide de l'espace de travail courant et produire un résumé structuré.

## Présentation

`dsh-plugin-guide` est la couche de guide communautaire et la compétence agent à la demande dédiée à la qualité des plugins et extensions DeepSeek Harness : il cartographie les trois niveaux `ENTRY` (reconnaissance et démarrage), `FLOW` (parcours utilisateur installation/configuration/usage/mise à niveau/désinstallation) et `BOOST` (bonnes pratiques Cordis), les différences entre versions hôtes et la discipline de preuve, tout en orientant les vérifications de conformité réelles vers [`dsh-standards`](https://github.com/PerryLink/dsh-standards).

## Démarrage rapide

1. Installez `dsh-plugin-guide` dans DeepSeek Harness :

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. Vérifiez l'état de montage :

```sh
# macOS / Linux
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide' -Context 0,2
```

3. Invoquez la compétence à la demande pour examiner un plugin cible :

```text
Examine ./my-plugin avec dsh-plugin-guide : donne d'abord le verdict ENTRY, puis indique quelles couches restent not-run.
```


### Installer depuis le marché DSH Desktop

Tous les plugins PerryLink sont consultables dans le marché intégré de DSH Desktop : **Marché → Sources → Ajouter une source → Coller** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Sélectionner**. L'installation reste soumise à la vérification d'identité npm du marché et à votre confirmation.

## Capacités clés

- **Carte qualité en trois couches** : distingue les trois pistes indépendantes `ENTRY`, `FLOW` et `BOOST`, en rappelant que `static` ≠ `runtime`, `recognized` ≠ `pass` et `not-run` ≠ `pass`.
- **Répartition claire dans l'écosystème** : ce paquet fournit le guide textuel et le routage des contrôles ; l'exécuteur de référence est [`dsh-standards`](https://github.com/PerryLink/dsh-standards), les clauses sous-jacentes résident dans `dsh-plugin-spec`, et le générateur de nouveaux projets dans [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start) (l'ancien `dsh-primer` est retiré de ce rôle).
- **Compétence chargée à la demande** : `index.js` lit `SKILL.md` et enregistre `dsh-plugin-guide` avec un `resourceBase` de type répertoire, sans alourdir l'invite système permanente.
- **Prêt à l'emploi sans compilation** : aucune étape de build ; la désinstallation retire proprement l'enregistrement via l'effet Cordis.

## Fonctionnement

![Schéma d'assemblage et de routage de dsh-plugin-guide](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` charge `index.js`, retire l'en-tête YAML frontmatter de `SKILL.md` et enregistre la compétence dans `ctx.skills` avec `source: bundled` ; les liens relatifs du corps (comme `docs/levels.md` et `docs/release-checklist.md`) sont résolus via le répertoire `resourceBase` et guident l'utilisateur vers `npx dsh-standards` ou `dsh-levels` pour les contrôles effectifs.

## Commandes, outils et interfaces

| Entrée | Type | Description |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | Compétence Agent | Carte qualité chargée à la demande, écarts de version hôte et routage des contrôles |
| `docs/levels.md` | Guide | Comprendre la séparation ENTRY / FLOW / BOOST en une page |
| `docs/release-checklist.md` | Guide | Liste de vérification avant publication d'un plugin |

## Configuration

Voir [docs/configuration.md](docs/configuration.md). Ce paquet ne déclare aucun `Config` Schemastery et ne lit aucune clé `config.*` ; il est uniquement monté via les lignes `id` et `name` de `cordis.patch.yml`.

## Limites de sécurité, permissions et restrictions connues

- **Capacité déclarée** : uniquement `fs:read` (lecture de `SKILL.md` et `docs/` dans le paquet) ; zéro requête réseau, zéro exécution de commande externe.
- **Pas de certification ni de classement officiel** : ce paquet est une couche de guide communautaire et de routage ; il ne délivre ni certification, ni note, ni classement. Les signatures d'API à jour font foi dans `dsh-doc` fourni par DSH.

## Compatibilité

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zéro dépendance runtime · Dernière vérification `dsh-v0.4.0-rc.1` (2026-12-27)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Téléchargements npm cumulés : **46,504** (du 2026-08-16 au 2026-12-21, [vérification API officielle](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide) ; comptage officiel npm incluant CI/miroirs/robots)
<!-- /automd:npm-downloads -->

## Aller plus loin

- Associez-le à `dsh-standards` pour exécuter la reconnaissance statique ENTRY ou l'audit sur trois niveaux :

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## FAQ

- **Où sont passés le générateur de squelette et la CLI `dsh-plugin-dev` ?** Le générateur de nouveaux projets a migré vers [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start) (l'ancien `dsh-primer` est retiré de ce rôle), les contrôles de conformité sont dans [`dsh-standards`](https://github.com/PerryLink/dsh-standards), et ce paquet se concentre sur la couche guide.
- **L'installation ralentit-elle le contexte des conversations quotidiennes ?** Non, la compétence n'est chargée qu'à la demande lorsqu'elle est déclenchée ou mentionnée.
- **Pourquoi `not-run` ne peut-il pas être écrit comme `pass` ?** La règle de preuve exige que chaque `pass` mentionne la commande, l'artefact, l'environnement et la date ; une couche non exécutée doit rester `not-run`.

## Écosystème et interopérabilité

`dsh-plugin-guide` fait partie de la famille de plugins PerryLink DSH et collabore avec `dsh-standards`, `dsh-primer` et `dsh-clinic` pour accompagner les auteurs de plugins ; le catalogue complet des 99 plugins figure dans [docs/family.md](docs/family.md).

## Développement et licence

```sh
npm test
npm run check
```

Licence : [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
