# dsh-plugin-guide

**Сначала задайте правильные вопросы: разберите уровни ENTRY / FLOW / BOOST для плагинов DeepSeek Harness и передайте фактические проверки профильным инструментам.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · **Русский** · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Быстрый старт](#быстрый-старт) · [Конфигурация](#конфигурация) · [FAQ](#faq)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![Реальный скриншот страницы плагина dsh-plugin-guide в DeepSeek Harness Web UI](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*Реальный скриншот (2026-12-13, DSH `0.3.0-rc.1`): страница Plugins → Installed со сведениями о `DSH Plugin Guide` и статусом `1 total · 1 running`.*


### Первая команда после установки

> Используй dsh-plugin-guide для быстрой проверки текущей рабочей области и выведи структурированную сводку.

## Описание

`dsh-plugin-guide` — это справочный слой сообщества и загружаемый по требованию навык агента по качеству плагинов и расширений DeepSeek Harness: он систематизирует карту вопросов для уровней `ENTRY` (распознавание и запуск), `FLOW` (пользовательский путь установки/настройки/использования/обновления/удаления) и `BOOST` (лучшие практики Cordis), различия между версиями хоста и дисциплину доказательств, направляя реальные проверки соответствия в [`dsh-standards`](https://github.com/PerryLink/dsh-standards).

## Быстрый старт

1. Установите `dsh-plugin-guide` в DeepSeek Harness:

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. Проверьте статус подключения:

```sh
# macOS / Linux
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide' -Context 0,2
```

3. Вызовите навык в диалоге для проверки нужного плагина:

```text
Проверь ./my-plugin с помощью dsh-plugin-guide: сначала дай заключение по ENTRY, затем укажи, какие уровни остаются not-run.
```


### Установка из каталога DSH Desktop

Все плагины PerryLink доступны во встроенном каталоге DSH Desktop: **Каталог → Источники → Добавить источник → Вставить** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Выбрать**. Установка по-прежнему проходит проверку подлинности npm в каталоге и требует вашего подтверждения.

## Основные возможности

- **Трёхуровневая карта качества**: разделяет независимые треки `ENTRY`, `FLOW` и `BOOST`, фиксируя правила `static` ≠ `runtime`, `recognized` ≠ `pass` и `not-run` ≠ `pass`.
- **Чёткое разделение ролей в экосистеме**: этот пакет отвечает за текстовое руководство и маршрутизацию проверок; исполнительный пакет — [`dsh-standards`](https://github.com/PerryLink/dsh-standards), базовые пункты спецификации — `dsh-plugin-spec`, генератор новых проектов — [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start) (прежний `dsh-primer` выведен из этой роли).
- **Загрузка навыка по требованию**: `index.js` читает `SKILL.md` и регистрирует навык `dsh-plugin-guide` с каталоговым `resourceBase`, не раздувая постоянный системный промпт.
- **Работа без сборки**: этап компиляции отсутствует; удаление полностью отменяет регистрацию через Cordis effect.

## Принцип работы

![Схема подключения и маршрутизации dsh-plugin-guide](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` загружает `index.js`, удаляет YAML frontmatter из `SKILL.md` и регистрирует навык в `ctx.skills` с `source: bundled`; относительные ссылки на документы внутри текста навыка (например, `docs/levels.md`, `docs/release-checklist.md`) разрешаются через каталоговый `resourceBase` и направляют пользователя к запуску `npx dsh-standards` или `dsh-levels` для реальной проверки.

## Команды, инструменты и интерфейсы

| Точка входа | Тип | Описание |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | Навык агента | Загружаемая по требованию карта качества, различия версий хоста и маршрутизация проверок |
| `docs/levels.md` | Руководство | Разделение ENTRY / FLOW / BOOST на одной странице |
| `docs/release-checklist.md` | Руководство | Чек-лист самопроверки перед публикацией плагина |

## Конфигурация

Подробности см. в [docs/configuration.md](docs/configuration.md). Пакет не объявляет Schemastery `Config` и не читает ключи `config.*`, подключаясь только через строки `id` и `name` в `cordis.patch.yml`.

## Границы безопасности, права и известные ограничения

- **Заявленные права**: только `fs:read` (чтение `SKILL.md` и `docs/` внутри пакета); без сетевых запросов и без запуска внешних команд.
- **Не официальная сертификация и не рейтинг**: пакет является руководством сообщества и маршрутизатором проверок — он не выдаёт сертификаты, не выставляет оценки и не строит рейтинги; актуальные сигнатуры API следует сверять по встроенному в DSH `dsh-doc`.

## Совместимость

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Ноль runtime-зависимостей · Последняя проверка `dsh-v0.4.0-rc.1` (2026-12-27)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Суммарные загрузки npm: **46,504** (с 2026-08-16 по 2026-12-21, [проверка официального API](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide); официальный подсчёт npm, включая CI/зеркала/ботов)
<!-- /automd:npm-downloads -->

## Расширенное использование

- Используйте совместно с `dsh-standards` для статической проверки ENTRY или трёхуровневого аудита:

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## FAQ

- **Куда делись генератор шаблонов и CLI `dsh-plugin-dev`?** Генератор новых проектов перенесён в [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start) (прежний `dsh-primer` выведен из этой роли), проверки соответствия находятся в [`dsh-standards`](https://github.com/PerryLink/dsh-standards), а этот пакет сфокусирован на руководстве.
- **Замедляет ли установка повседневный контекст диалога?** Нет, навык загружается только по требованию при явном вызове или срабатывании.
- **Почему `not-run` нельзя записывать как `pass`?** Правило доказательств требует указывать для каждого `pass` команду, артефакт, окружение и дату; незапущенный уровень обязан оставаться `not-run`.

## Экосистема и совместимость

`dsh-plugin-guide` входит в семейство плагинов PerryLink DSH и работает в связке с `dsh-standards`, `dsh-primer` и `dsh-clinic`; полный каталог из 99 плагинов см. в [docs/family.md](docs/family.md).

## Разработка и лицензия

```sh
npm test
npm run check
```

Лицензия: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
