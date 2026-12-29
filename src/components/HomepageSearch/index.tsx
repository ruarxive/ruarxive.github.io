import React from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import stats from '@site/src/data/archive-stats.json';
import { FILE_FORMS, RESOURCE_FORMS, count } from '@site/src/utils/format';
import { DB_URL } from '@site/src/utils/archiveStats';
import styles from './styles.module.css';

/** The search itself lives on db.ruarxive.org, which reads the query from ?q=. */
export default function HomepageSearch(): JSX.Element {
  useBrokenLinks().collectAnchor('search');
  return (
    <section id="search" className={styles.search}>
      <div className="container">
        <h2 className={styles.title}>Есть ли сайт в архиве?</h2>
        <p className={styles.subtitle}>
          Поиск откроется в <a href={DB_URL}>базе архивов</a>: {count(stats.totals.resources, RESOURCE_FORMS)},{' '}
          {count(stats.totals.files, FILE_FORMS)}, ссылки на скачивание и инструкции.
        </p>
        <form className={styles.form} role="search" action={`${DB_URL}/`} method="get">
          <input
            type="search"
            name="q"
            className={styles.input}
            placeholder="Например, echo.msk.ru или sledcom.ru"
            aria-label="Адрес сайта, название или организация"
            required
          />
          <button type="submit" className="button button--primary button--lg">
            Найти
          </button>
        </form>
        <p className={styles.note}>
          База неполная. Если сайта в ней нет, а он под угрозой, <Link to="#request">отправьте запрос на архивацию</Link>.
        </p>
      </div>
    </section>
  );
}
