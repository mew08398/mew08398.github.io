mkdir -p thu/ra && cd thu/ra || exit 1; set +e
UA='Mew08398 event reader/1.0 (+https://mew08398.github.io/)'
g(){ curl -sS -m 25 --compressed -A "$UA" -o "$1" -w "$1 %{http_code} %{size_download} %{url_effective}\n" "$2" 2>&1 | tee -a log.txt; sleep 2; }
g city-robots.txt https://hello.hochiminhcity.gov.vn/robots.txt
g city-list.html https://hello.hochiminhcity.gov.vn/vi/events
g city-one.html https://hello.hochiminhcity.gov.vn/vi/events/0f9c1049-ae86-468b-b088-95894b63ae5e
g lmx-robots.txt https://sukien.lmx.vn/robots.txt
g lmx-list.html https://sukien.lmx.vn/tp-hcm
g lmx-free.html https://sukien.lmx.vn/mien-phi
g lmx-one.html https://sukien.lmx.vn/su-kien/ngoi-lang-giang-sinh-duoi-long-dat-ga-metro-nha-hat-thanh-pho-65b990273663eab4
g lmx-two.html https://sukien.lmx.vn/su-kien/le-hoi-hoa-tet-van-phuc-2027-5d29c8932ee2664a
g lmx-sitemap.xml https://sukien.lmx.vn/sitemap.xml
g kworb.html https://kworb.net/spotify/country/vn_daily.html
g trends.xml 'https://trends.google.com/trending/rss?geo=VN'
cat > q.sparql <<'Q'
SELECT ?f ?fLabel ?d ?vi WHERE { ?f wdt:P31/wdt:P279* wd:Q11424; p:P577 ?s. ?s ps:P577 ?d; pq:P291 wd:Q881. FILTER(?d >= "2026-12-20T00:00:00Z"^^xsd:dateTime && ?d < "2027-07-01T00:00:00Z"^^xsd:dateTime) OPTIONAL{?f rdfs:label ?vi FILTER(lang(?vi)="vi")} SERVICE wikibase:label { bd:serviceParam wikibase:language "vi,en". } } LIMIT 100
Q
curl -sS -m 50 -A "$UA" -G --data-urlencode query@q.sparql -d format=json -o wikidata.json -w "wikidata %{http_code} %{size_download}\n" https://query.wikidata.org/sparql | tee -a log.txt
