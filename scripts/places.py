"""Builds Cerino's shared directory of restaurants, bars and cafes from open data (Overture Maps Places).
One small gzip file per map square of a quarter of a degree, so nobody has to look places up one by one.
Line: name, latitude, longitude, website, phone, street, category (tab separated)."""
import duckdb, gzip, os, re, sys, urllib.request
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
x = urllib.request.urlopen('https://overturemaps-us-west-2.s3.amazonaws.com/?list-type=2&prefix=release/&delimiter=/').read().decode()
rel = sorted(re.findall(r'<Prefix>release/([\d.-]+)/</Prefix>', x))[-1]
c = duckdb.connect()
c.execute("install httpfs; load httpfs; set s3_region='us-west-2'; set preserve_insertion_order=false; set memory_limit='12GB'; set temp_directory='/tmp/duck'")
c.execute(f"""create table p as select names.primary n, round((bbox.ymin+bbox.ymax)/2,5) la, round((bbox.xmin+bbox.xmax)/2,5) lo,
  websites[1] w, phones[1] t, addresses[1].freeform a, coalesce(taxonomy.primary, basic_category) k, operating_status s
  from read_parquet('s3://overturemaps-us-west-2/release/{rel}/theme=places/type=place/*')
  where list_contains(taxonomy.hierarchy, 'food_and_drink') and names.primary is not null and (websites[1] is not null or phones[1] is not null)
    and coalesce(confidence, 1) >= 0.45 and coalesce(operating_status, 'open') not like '%closed%'""")
tot, web, tel = c.execute("select count(*), count(w), count(t) from p").fetchone()
cl = lambda v, m: re.sub(r'\s+', ' ', str(v or '')).strip()[:m]
cur = c.execute("select floor(la*4)::int y, floor(lo*4)::int x, n, la, lo, w, t, a, k from p order by 1, 2")
key, buf, files, size, big = None, [], 0, 0, 0
def flush():
    global files, size, big
    if not buf: return
    d = gzip.compress('\n'.join(buf).encode(), 9, mtime=0); files += 1; size += len(d); big = max(big, len(d))
    p = os.path.join(out, str(key[0])); os.makedirs(p, exist_ok=True); open(os.path.join(p, f'{key[1]}.gz'), 'wb').write(d)
while True:
    R = cur.fetchmany(20000)
    if not R: break
    for y, xx, n, la, lo, w, t, a, k in R:
        if (y, xx) != key: flush(); key, buf = (y, xx), []
        buf.append('\t'.join([cl(n, 90), str(la), str(lo), re.sub(r'^https?://', '', cl(w, 200)), cl(t, 24), cl(a, 80), cl(k, 40)]))
flush()
S = f'release {rel}\nplaces {tot}\nwith website {web}\nwith phone {tel}\nfiles {files}\nbytes {size}\nbiggest {big}\n'
open(os.path.join(out, 'stats.txt'), 'w').write(S); print(S)
