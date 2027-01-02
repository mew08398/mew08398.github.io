import unittest
from datetime import datetime, timedelta
from tin import VN, parse, merge, groups, valid

D = datetime(2027,1,2,8,0,tzinfo=VN)
URL = 'https://tuoitre.vn/nhip-song-so.rss'
S = '''<rss><channel><item><title>Ứng dụng AI cho điện thoại</title>
<link>https://tuoitre.vn/tin-ai.htm</link>
<pubDate>Fri, 01 Jan 2027 22:15:00 +0700</pubDate></item></channel></rss>'''
class Tests(unittest.TestCase):
    def test_source(self):
        self.assertFalse(valid('https://tuoitre.vn.example.org/tin.htm','tuoitre.vn'))
        self.assertFalse(parse(S.replace('tuoitre.vn','other.example'),URL,D))
        self.assertFalse(parse(S.replace('Ứng dụng','Tin đồn'),URL,D))
        self.assertFalse(parse(S.replace('Ứng dụng','&lt;script&gt;'),URL,D))
        self.assertFalse(parse(S.replace('2027','2037'),URL,D))
        self.assertFalse(parse(S,URL,D+timedelta(days=7)))
    def test_vietnam_time(self):
        t=S.replace('Fri, 01 Jan 2027 22:15:00 +0700','1/2/2027 6:36:00\u202fAM')
        self.assertEqual(parse(t,URL,D)[0]['luc'],'2027-01-02T06:36+07:00')
        self.assertFalse(parse(t.replace('AM','PM'),URL,D))
    def test_merge(self):
        rows = parse(S,URL,D)
        self.assertEqual(len(rows),1)
        a = merge({},[('ai',rows*2)],D)
        self.assertEqual(a['ai'],rows)
        self.assertEqual(merge(a,[],D),a)
        self.assertEqual(merge(a,[],D+timedelta(days=7))['ai'],[])
        self.assertEqual(list(groups('dilai','Xe buýt ở Hà Nội')),[])
        self.assertEqual(list(groups('dilai','Xe buýt ở TP.HCM')),['dilai'])
if __name__=='__main__':
    unittest.main()
