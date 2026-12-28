---
title: Большая российская энциклопедия
sidebar_label: Большая российская энциклопедия
description: "Кампания июня 2024 года: статьи bigenc.ru и old.bigenc.ru, ZIP на hubofdata и неполный WARC bigenc.ru в хранилище."
last_update:
  date: 2026-12-28
keywords: [брэ, bigenc, энциклопедия, hubofdata]
---

# Большая российская энциклопедия

В июне 2024 года Ruarxive сохранял статьи Большой российской энциклопедии: руководство проекта предупредило, что сайт могут закрыть 17 июня ([#129](https://t.me/ruarxive/129), 14.06.2024).

## Что опубликовано

Цифры в этой таблице — из постов канала на указанные даты, не из позднего пересчёта.

| Что | Объём по посту | Где лежит | Пост |
|---|---|---|---|
| Статьи `old.bigenc.ru` | 82 228 статей, 1,4 ГБ в сжатом виде (ZIP около 1 ГБ) | [oldbigenc-filedump](https://hubofdata.ru/dataset/oldbigenc-filedump) | [#130](https://t.me/ruarxive/130) (18.06.2024), [#131](https://t.me/ruarxive/131) (28.06.2024) |
| Статьи `bigenc.ru` | 224 556 статей, 6,9 ГБ в сжатом виде (ZIP около 7 ГБ) | [bigenc-filedump](https://hubofdata.ru/dataset/bigenc-filedump) | те же |
| WARC на 18.06.2024 | 35 ГБ, 425 тысяч файлов | в посте сбор назван продолжающимся | [#130](https://t.me/ruarxive/130) |

## Что лежит в хранилище

По снимку хранилища от 28.12.2026, папка [webcollect2024/bigenc](https://cdn.ruarxive.org/public/webcollect2024/bigenc/) — 17 файлов, 106,9 ГБ. Оба хоста находятся [поиском на главной](/#search).

| Что | Объём | Папка | Даты файлов |
|---|---:|---|---|
| WARC `bigenc.ru` ([bigenc.ru.warc.gz](https://cdn.ruarxive.org/public/webcollect2024/bigenc/wa/bigenc.ru/bigenc.ru.warc.gz)) | 94,3 ГБ | [wa/bigenc.ru](https://cdn.ruarxive.org/public/webcollect2024/bigenc/wa/bigenc.ru/) | 05.07.2024 |
| CDX, журнал и базы обхода | 3,7 ГБ | та же | 05.07.2024, `warcindex.db` — 19.01.2025 |
| Статьи `bigenc.ru` ([files.zip](https://cdn.ruarxive.org/public/webcollect2024/bigenc/filedumps/bigenc/storage/files.zip)) | 7,3 ГБ | [filedumps/bigenc](https://cdn.ruarxive.org/public/webcollect2024/bigenc/filedumps/bigenc/) | 15–16.06.2024 |
| Статьи `old.bigenc.ru` ([files.zip](https://cdn.ruarxive.org/public/webcollect2024/bigenc/filedumps/old.bigenc/storage/files.zip)) | 1,5 ГБ | [filedumps/old.bigenc](https://cdn.ruarxive.org/public/webcollect2024/bigenc/filedumps/old.bigenc/) | 17.06.2024 |

**WARC неполный.** Обход wpull шёл с 14.06 по 05.07.2024. Журнал обрывается посреди загрузки, итоговой строки `FINISHED` в нём нет. В CDX 824 960 записей: 421 387 на bigenc.ru, 299 090 на i.bigenc.ru (изображения), 101 551 на s.bigenc.ru. Разных адресов статей вида `bigenc.ru/c/…` в нём 104 211, а в выгрузке — 224 556 статей. WARC для `old.bigenc.ru` в хранилище нет, есть только выгрузка статей.

Итогового сообщения о WARC в канале на 19.11.2026 не было.

В октябре 2024 года СМИ сообщили, что материалы энциклопедии собираются передать в проект РуВики ([#137](https://t.me/ruarxive/137), 07.10.2024). Это сообщение о планах издателя, а не отчёт об архиве Ruarxive.

## Чем эта копия отличается от снимка сайта

ZIP на hubofdata — выгрузка статей, а не обход всех адресов сайта со стилями, поиском и служебными страницами. WARC содержит страницы вместе с изображениями и оформлением, но покрывает меньше половины статей. Полный набор статей — в ZIP. Для цитаты указывайте набор hubofdata, а WARC — только если нужная страница в нём открывается.

Образец ссылки на файл архива — в статье [«Как цитировать»](/kb/users/citation). Подставьте URL набора hubofdata или файла в хранилище и дату обращения.

## Связанные материалы

- [Планы архивации](/kb/archive-plans) — строка кампании 14–28.06.2024
- [Исчезающие российские ресурсы](/kb/case-studies/russia-resources-disappearing)
- [Статистика: снимок](/kb/resources/stats-snapshot)
- [История проекта](/kb/about/project-history)
