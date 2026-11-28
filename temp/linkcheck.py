#!/usr/bin/env python3
"""Проверка внешних ссылок в kb/ — HEAD, затем GET для неоднозначных кодов."""
import concurrent.futures as cf
import os
import re
import subprocess
import sys

URL_RE = re.compile(r'https?://[^\s\)\]\"\'<>`]+')
UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0 Safari/537.36")

SKIP = re.compile(
    r'(localhost|127\.0\.0\.1|example\.(com|org|net)|\{|}|YOUR_|<your|\$\{|\*|\+\+|'
    r'YOURDOMAIN|\.test/?$|example\.gov|foo\.bar|bar\.com|baz\.com|'
    r'user1|username|ChannelName|AbCdE|AbCDeFgHiJkLm|news\.ycombinator|'
    r'\*\*\*|your-site|mysite|example\.ru)', re.I)

def collect():
    out = {}
    for dp, _, fn in os.walk('kb'):
        for f in fn:
            if not f.endswith('.md'):
                continue
            p = os.path.join(dp, f)
            txt = open(p, encoding='utf-8').read()
            for m in URL_RE.finditer(txt):
                u = m.group(0).rstrip('.,;:)')
                if SKIP.search(u):
                    continue
                out.setdefault(u, set()).add(p)
    return out

def check(url):
    cmd = ['curl', '-sS', '-o', '/dev/null', '-w', '%{http_code} %{url_effective}',
           '-L', '--max-time', '15', '--retry', '1', '-A', UA,
           '-H', 'Accept: text/html,*/*', url]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=25)
        parts = r.stdout.strip().split(' ', 1)
        code = parts[0] if parts else '000'
        eff = parts[1] if len(parts) > 1 else url
        if code in ('000', '') and r.stderr:
            code = 'ERR'
        return code, eff
    except Exception as e:
        return 'ERR', f'{url} [{type(e).__name__}]'

def main():
    urls = collect()
    print(f'Проверяю {len(urls)} URL...', flush=True)
    results = {}
    with cf.ThreadPoolExecutor(max_workers=24) as ex:
        futs = {ex.submit(check, u): u for u in urls}
        done = 0
        for f in cf.as_completed(futs):
            u = futs[f]
            try:
                results[u] = f.result()
            except Exception:
                results[u] = ('ERR', u)
            done += 1
            if done % 100 == 0:
                print(f'  {done}/{len(urls)}', flush=True)
    with open('/tmp/kb_linkcheck.txt', 'w', encoding='utf-8') as fh:
        for u in sorted(urls):
            code, eff = results[u]
            refs = ','.join(sorted(urls[u]))
            fh.write(f'{code}\t{u}\t{eff}\t{refs}\n')
    from collections import Counter
    c = Counter(results[u][0] for u in urls)
    print('\n=== СВОДКА ===')
    for code, n in c.most_common():
        print(f'{code}: {n}')
    print('\n=== ПРОБЛЕМНЫЕ (4xx/5xx/ERR) ===')
    for u in sorted(urls):
        code, eff = results[u]
        if code.startswith('4') and code not in ('401', '403', '429', '418') \
           or code.startswith('5') or code in ('ERR', '000'):
            print(f'{code}  {u}')
            print(f'      -> {sorted(urls[u])[:3]}')
    print('\n=== ТРЕБУЮТ РУЧНОЙ ПРОВЕРКИ (401/403/429/418) ===')
    for u in sorted(urls):
        code, eff = results[u]
        if code in ('401', '403', '429', '418'):
            print(f'{code}  {u}')

if __name__ == '__main__':
    main()
