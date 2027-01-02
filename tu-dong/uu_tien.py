"""Send only a list of topic codes to the next job. Never publish counts or paths."""
import json, os
from urllib.request import Request, urlopen

def rank(rows):
    totals={k:[0,0,0] for k in ('ai','dulich','vanhoa','dilai')}
    topics={'/':'dulich','/cam-nang/':'dulich','/su-kien/':'dulich','/xu-huong/':'vanhoa',
            '/mew-ai/':'ai','/di-lai/':'dilai','/en/':'dulich','/en/events/':'dulich',
            '/en/getting-around/':'dilai','/en/guide/':'dulich'}
    for row in rows:
        topic=topics.get(row['dimensionValues'][0]['value'].removesuffix('index.html'))
        if topic:
            dim=row['dimensionValues']
            period=int(dim[1]['value'].split('_')[-1]) if len(dim)>1 else 0
            if 0<=period<3:
                totals[topic][period]+=int(row['metricValues'][0]['value'])
    def score(k):
        total,week,previous=totals[k]
        return total,week-previous
    return sorted(totals,key=score,reverse=True) if any(a[0] for a in totals.values()) else []

if __name__=='__main__':
    query={'dateRanges':[{'startDate':'28daysAgo','endDate':'yesterday'},
                         {'startDate':'7daysAgo','endDate':'yesterday'},
                         {'startDate':'14daysAgo','endDate':'8daysAgo'}],
           'dimensions':[{'name':'pagePath'}],'metrics':[{'name':'screenPageViews'}],
           'dimensionFilter':{'filter':{'fieldName':'hostName','stringFilter':{
               'matchType':'EXACT','value':'mew08398.github.io'}}},'limit':1000}
    req=Request('https://analyticsdata.googleapis.com/v1beta/properties/571984901:runReport',
        data=json.dumps(query).encode(),headers={'Content-Type':'application/json',
        'Authorization':'Bearer '+os.environ['GA_TOKEN']})
    with urlopen(req,timeout=15) as response:
        order=rank(json.load(response).get('rows',[]))
    with open(os.environ['GITHUB_OUTPUT'],'a') as output:
        print('order='+json.dumps(order),file=output)
