mkdir -p thu/ra && cd thu/ra || exit 1; set +e
UA='Mew08398 event reader/1.0 (+https://mew08398.github.io/)'
g(){ curl -sS -m 20 --compressed -A "$UA" -o "$1" -w "$1 %{http_code} %{size_download}\n" "$2" 2>&1 | tee -a log2.txt; sleep 1; }
g city-en.html https://hello.hochiminhcity.gov.vn/en/events/0f9c1049-ae86-468b-b088-95894b63ae5e
n=0; for u in $(grep -o '/vi/events/[0-9a-f-]\{36\}' city-list.html | sort -u); do n=$((n+1)); g c$n.html https://hello.hochiminhcity.gov.vn$u; done
n=0; for u in $(grep -o 'https://sukien.lmx.vn/su-kien/[a-z0-9-]*' lmx-free.html | sort -u); do n=$((n+1)); g l$n.html $u; done
python3 - <<'P'
import glob,re,json
out=[]
for f in sorted(glob.glob('c*.html')+glob.glob('l*.html')):
  for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>',open(f).read(),re.S):
    try: d=json.loads(b)
    except Exception as e: out.append([f,str(e)]); continue
    for x in d if isinstance(d,list) else [d]:
      if x.get('@type')=='Event': x.pop('image',0); out.append([f,x])
json.dump(out,open('ld.json','w'),ensure_ascii=False,indent=1)
P
rm -f c[0-9]*.html l[0-9]*.html
