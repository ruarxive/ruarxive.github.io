---
title: ruarxive-db
sidebar_label: ruarxive-db (каталог)
description: "Открытый каталог хранилища Ruarxive: коллекции, записи о сохранённых ресурсах и ссылки на файлы в YAML, наборы данных в JSONL, Parquet и DuckDB, сайт db.ruarxive.org с поиском и API."
last_update:
  date: 2026-12-28
---

# ruarxive-db (каталог хранилища)

**ruarxive-db** — открытый каталог того, что лежит в хранилище Ruarxive: коллекции, записи о сохранённых сайтах и ресурсах, ссылки на файлы в `cdn.ruarxive.org/public/`. Из него строятся сайт [db.ruarxive.org](https://db.ruarxive.org/) с поиском и статистика на главной странице ruarxive.org. Перед новой кампанией по каталогу удобно проверить, не сохранён ли ресурс раньше.

- Сайт: [db.ruarxive.org](https://db.ruarxive.org/)
- Репозиторий: [github.com/ruarxive/ruarxive-db](https://github.com/ruarxive/ruarxive-db) · Лицензия: MIT · Выпуск v1.0.0 — 14.12.2025, экспорт для сайта — 28.12.2026.

> Цифры и команды на этой странице сверены с репозиторием и проверены запуском 29.10.2026. Цифры обновлены 28.12.2026.

## Что внутри

| Путь | Что лежит |
| :--- | :--- |
| `data/collections/*.yaml` | 115 коллекций: название, описание, дата и причина сбора, список записей (тип и причина заполнены не у всех) |
| `data/records/<коллекция>/*.yaml` | 3 546 записей о ресурсах: адрес, домен, статус, тип ресурса, причина, стратегия, инструменты, формат, приоритет, ссылки на файлы |
| `data/datasets/` | Те же данные таблицами `collections`, `records`, `resources` в JSONL (сжатие zstd), Parquet и базе `ruarxive.duckdb` |
| `data/datasets/files.jsonl.zst` | Все известные файлы хранилища: адрес, размер, тип, коллекция, запись |
| `data/datasets/site/v2/` | Экспорт для сайтов: `summary.json` (статистика) и `resources.json` (ресурсы со ссылками на файлы) |
| `builder.py`, `site_export.py` | Сборка наборов данных и экспорта для сайтов |
| `website/` | Генератор сайта db.ruarxive.org |
| `scripts/` | Проверка YAML, обновление коллекций и сбор списков файлов хранилища |

Пример записи (`data/records/media2022/t-me-4.yaml`, сокращено):

```yaml
id: t-me-4
name: Телеграм канал Полигон Медиа
date: '2022-03-25T07:18:00.000Z'
status: собран
resource_type: телеграм канал
reason: Внесение организации в реестр иностранных агентов
tools:
- telegram desktop
format: zip
collection:
  id: media2022
resources:
- type: storage
  name: poligon.media_telegram-2022-03-25.zip
  url: https://cdn.ruarxive.org/public/webcollect2022/media2022/poligon.media_telegram/poligon.media_telegram-2022-03-25.zip
```

Описание коллекций и записей пришло из базы Airtable, списки файлов — из снимков хранилища по SFTP и реестра [`allarchives.csv`](https://cdn.ruarxive.org/public/allarchives.csv). Исходные списки файлов (`data/filelists/`) в публичный репозиторий не входят.

## Проверить, сохранён ли сайт

Самый быстрый способ — поиск в [базе архивов](https://db.ruarxive.org/). Она принимает адрес, часть адреса, название и коллекцию. На странице записи перечислены файлы с размерами и ссылками, там же сказано, чем их открыть.

Те же данные доступны в JSON. Найти все копии сайта:

```bash
curl -s https://db.ruarxive.org/api/v1/resources.json \
  | jq -c '.resources[] | select(.name == "agentura.ru") | .entries[] | [.collection, .records, .totalFiles, .totalBytes]'
# ["media2022",["agentura-ru"],3,88130592]
```

Получить файлы записи:

```bash
curl -s https://db.ruarxive.org/api/v1/records/agentura-ru.json | jq -c '.files[] | [.url, .size]'
# ["https://cdn.ruarxive.org/public/webcollect2022/media2022/agentura.ru/agentura.ru.warc.gz",85062842]
# …
```

Описание API и наборы данных — на странице [«Данные»](https://db.ruarxive.org/data/).

## Запросы к каталогу

Parquet-файлы можно читать прямо из GitHub, без клонирования. Пример для [DuckDB](https://duckdb.org/):

```sql
-- Запись о сайте и инструмент, которым он собран
SELECT collection_id, name, status, date, tools
FROM 'https://raw.githubusercontent.com/ruarxive/ruarxive-db/main/data/datasets/records.parquet'
WHERE domain = 'agentura.ru';
-- media2022 | Agentura.ru | собран | 2022-03-20T14:26:00.000Z | [wpull]

-- Какими инструментами собирали
SELECT unnest(tools) AS tool, count(*) AS n
FROM 'https://raw.githubusercontent.com/ruarxive/ruarxive-db/main/data/datasets/records.parquet'
GROUP BY tool ORDER BY n DESC;
```

Второй запрос на 28.12.2026 даёт: wpull — 997 записей, Telegram Desktop — 9, wget — 2, apibackuper, aria2 и instaloader — по одной. Поле `tools` заполнено только у 1 009 записей из 3 546.

Таблица `resources` связана с `records` по `record_id` и содержит файлы: имя, адрес, размер, дату изменения, тип и расширение.

## Сборка наборов данных

```bash
git clone https://github.com/ruarxive/ruarxive-db.git
cd ruarxive-db
pip install -r requirements.txt

python3 builder.py build          # data/datasets/: JSONL, Parquet, DuckDB из YAML
python3 site_export.py --check    # проверить экспорт для сайта без исходных списков файлов
```

Наборы в репозитории собирают вручную, поэтому они могут отставать от YAML. На 28.12.2026 они совпадают: 3 546 записей и 21 571 файл. Для точных подсчётов пересоберите наборы. Сам экспорт для сайта (`python3 site_export.py` без `--check`) требует `data/filelists/`, которых в репозитории нет.

## Что показывает экспорт для сайта

По `v2/summary.json` от 29.12.2026:

- в хранилище учтено 14,69 ТБ, 123 312 файлов, 3 339 сайтов и наборов данных;
- в каталоге 115 коллекций; ещё 3 папки хранилища в нём не описаны;
- источники — снимки хранилища от 28.12.2026, 13.10.2026 и 13.12.2025, реестр `allarchives.csv` от 12.12.2023 и записи каталога о 14 файлах, которых нет в списках;
- реестр 2023 года не раскрывает глубоко вложенные папки, поэтому часть файлов не учтена.

ТБ здесь — 10¹² байт, как на странице [«Консервированное государство»](/kb/projects/preserved-government). Это нижняя оценка объёма архива.

### Как данные попадают на сайт

1. После обновления списков файлов `site_export.py` пересобирает экспорт, изменения отправляются в `main`. Workflow `website.yml` публикует db.ruarxive.org.
2. Workflow `site-export.yml` в ruarxive-db проверяет экспорт (`site_export.py --check`) и отправляет событие `repository_dispatch` в репозиторий сайта.
3. Workflow `sync-archive-data.yml` сайта забирает экспорт этого коммита (`scripts/sync-archive-data.mjs --remote`), обновляет статистику в `src/data/archive-stats.json` и запускает публикацию.

Подробности и схема файлов — в [`docs/SITE_EXPORT.md`](https://github.com/ruarxive/ruarxive-db/blob/main/docs/SITE_EXPORT.md), схема YAML — в [`docs/YAML_DATABASE.md`](https://github.com/ruarxive/ruarxive-db/blob/main/docs/YAML_DATABASE.md).

## Ограничения

- **Каталог неполный.** Без записи остаётся 49 631 файл (75 ГБ), почти все — в папке `apibackuper/domgoslic`. У большинства записей есть только название, адрес, домен, дата, статус, коллекция и ссылки на файлы.
- **Поиск показывает и пустые захваты.** Поиск строится и по спискам файлов. В `webcollect2024` и `webcollect2025` 20 захватов не сохранили ни одной страницы, например `90.rosstat.gov.ru` и `opendata.rkomi.ru`. Ещё 182 таких захвата лежат в более старых папках. Они есть в поиске, но записей в каталоге у них нет.
- **Дата файла — дата изменения в хранилище**, а не дата сбора. Они могут расходиться.
- **Обновление ручное.** Данные обновляются по мере новых снимков хранилища.

## Связанные материалы

- [Все инструменты Ruarxive](/kb/instruments/ruarxive-tools)
- [Консервированное государство](/kb/projects/preserved-government) — коллекции госсайтов, цифры по тому же экспорту
- [Архивы контента российских СМИ](/kb/projects/russian-smi)
- [Статистика Ruarxive: снимок](/kb/resources/stats-snapshot)
- [Запрос на архивацию ресурса](/kb/preserved-projects-form)
