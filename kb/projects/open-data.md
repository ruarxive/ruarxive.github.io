---
title: Порталы открытых данных
sidebar_label: Порталы открытых данных
description: "Кампания апреля–мая 2022 года: 37 порталов открытых данных, 43 ГБ в сжатом виде, и что лежит в папке dataportals хранилища."
last_update:
  date: 2026-12-28
keywords: [открытые данные, data.gov.ru, dataportals]
---

# Порталы открытых данных

С 8 апреля по 20 мая 2022 года Ruarxive собирал российские порталы открытых данных. К 20 мая в посте названы 37 сайтов: 43 ГБ в сжатом виде (zip и warc.gz) и около 320 ГБ в распакованном ([#43](https://t.me/ruarxive/43), [#55](https://t.me/ruarxive/55)). Крупнейшие в том посте — opendata.mkrf.ru (15 ГБ) и data.gov.ru (14 ГБ).

Оценка из поста о старте: таких порталов, разделов и сайтов в России больше 240. Кампания покрыла не все.

## Где лежит список и код

- Таблица кампании: [airtable.com/shr1rzsajTM5SSyoI](https://airtable.com/shr1rzsajTM5SSyoI). К 11 апреля 2022 года в ней были систематизированы data.gov.ru, data.mos.ru, opendata.mkrf.ru и раздел открытых данных Росстата; архив fedstat.ru к этой дате был готов ([#43](https://t.me/ruarxive/43), [#44](https://t.me/ruarxive/44)).
- Код выгрузки: [ruarxive/rudatarchive](https://github.com/ruarxive/rudatarchive).
- Слепок data.gov.ru от 2 февраля 2022 года и региональные порталы 2017 года указаны в посте о старте.

Порталы устроены по-разному, поэтому одной обходкой HTML дело не ограничивалось: часть снимали как веб-архив, часть — скриптом под конкретный портал. Отчёты Счётной палаты, собранные позже через API, описаны отдельно в [кейсе про API](/kb/case-studies/api-archiving-scale).

## Папка `dataportals` в хранилище

В снимке хранилища папка [dataportals](https://cdn.ruarxive.org/public/dataportals/) — 38 ресурсов и 47,6 ГБ. Это не дословная копия фразы «37 сайтов, 43 ГБ»: снимок каталога и пост от 20 мая 2022 года считались в разное время. Крупнейшие в этом снимке:

| Портал | Объём | Папка | Дата файла |
|---|---:|---|---|
| opendata.mkrf.ru | 15,9 ГБ | `2021-06-13` | 11.04.2022 |
| data.gov.ru | 15,0 ГБ | `2022-02-02` | 02.02.2022 |
| data.mos.ru | 6,0 ГБ | `2021-07-01` | 11.04.2022 |
| rosstat.gov.ru | 5,3 ГБ | `2022-01-29` | 10.04.2022 |

Дальше в той же папке — региональные порталы апреля 2022 года. Крупнейший из них — www.opendata71.ru, 1,5 ГБ; затем opendata.perm.ru, opendata.yarcloud.ru, data.admhmao.ru и другие. Слепок fedstat.ru в этой папке — 0,09 ГБ (файл 10.04.2022).

Более ранние копии тех же порталов лежат в других местах. Полный перечень — в разделе «Порталы открытых данных в индексе» страницы [«Консервированное государство»](/kb/projects/preserved-government):

- [webcollect/data](https://cdn.ruarxive.org/public/webcollect/data/) — data.mos.ru, 16,1 ГБ (07.10–30.11.2014), и data.gov.ru, 0,88 ГБ;
- data.gov.ru в коллекции `gov` — 58,4 ГБ, веб-архив 21.02–28.04.2017;
- [datacollect/opendata.mkrf.ru/packages](https://cdn.ruarxive.org/public/datacollect/opendata.mkrf.ru/packages/) — 15,9 ГБ, дата файла 25.06.2021;
- [datacollect/fedstat.ru/dump_20130805](https://cdn.ruarxive.org/public/datacollect/fedstat.ru/dump_20130805/) — 6,8 ГБ, дата файла 05.08.2013.

Более поздние копии — в [webcollect2024/opendata](https://cdn.ruarxive.org/public/webcollect2024/opendata/): 8 порталов, 7,3 ГБ, 28.03.2024. Захват opendata.rkomi.ru пустой: сервер не ответил.

## Что эта кампания не закрывает

Раздел открытых данных Росимущества (`rosim.gov.ru/opendata`) к декабрю 2023 года отвечал 404. Снимок Internet Archive от 5 февраля 2022 года ещё показывает раздел; с февраля 2022 года сайт закрыт для индексации с нероссийских IP ([#113](https://t.me/ruarxive/113)). Это отдельный случай, не файл из папки `dataportals`.

Превентивный сбор Росстата и ЕМИСС объявлен 19 мая 2025 года ([#159](https://t.me/ruarxive/159)). В хранилище лежат 68 сайтов Росстата, 339,9 ГБ; fedstat.ru среди них нет. На ноябрь 2026 года fedstat.ru ещё отвечает, срок вывода сдвигали; актуальный статус и более ранние слепки — на странице [кампаний госсайтов 2022–2025](/kb/projects/government-campaigns-2022#росстат-и-емисс-2025).

## Связанные материалы

- [Планы архивации](/kb/archive-plans)
- [Архивация через API](/kb/case-studies/api-archiving-scale)
- [Консервированное государство](/kb/projects/preserved-government)
- [Статистика: снимок](/kb/resources/stats-snapshot)
