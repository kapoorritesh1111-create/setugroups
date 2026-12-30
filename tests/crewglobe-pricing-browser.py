"""Exercise the complete production build against both marketing hosts.
Run npm run build && VERCEL=1 npm start -- --port 3233, then this script.
No intake or user data is submitted; FX fixture and failure are explicit.
"""
import json, os, urllib.request, urllib.error, urllib.parse, datetime
from playwright.sync_api import sync_playwright
BASE=os.environ.get('CREWGLOBE_TEST_BASE','http://127.0.0.1:3233')
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs): return None
opener=urllib.request.build_opener(NoRedirect())
fx={'date':datetime.date.today().isoformat(),'rates':{'GEL':1,'USD':2.5841,'EUR':2.7412,'INR':2.7583/100,'AED':7.0354/10}}
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--disable-dev-shm-usage','--no-sandbox'])
    for host in ('crewglobe.com','crewglobe.ge'):
        for locale in ('en','ka','hi','ru'):
            page=browser.new_page(viewport={'width':390,'height':844})
            failures=[]
            page.on('pageerror',lambda e: failures.append(str(e)))
            mode={'failure':False,'region':'INR' if host.endswith('.com') else 'EUR'}
            def relay(route):
                parsed=urllib.parse.urlsplit(route.request.url)
                if parsed.hostname!=host:
                    return route.abort()
                if parsed.path=='/api/crewglobe-fx':
                    return route.fulfill(status=503 if mode['failure'] else 200,content_type='application/json',body=json.dumps({'date':None,'rates':None,'suggestedCurrency':mode['region']} if mode['failure'] else {**fx,'suggestedCurrency':mode['region']}))
                suffix=parsed.path+('?' + parsed.query if parsed.query else '')
                headers={k:v for k,v in route.request.headers.items() if k.lower() not in ('host','accept-encoding')};headers['Host']=host
                try: response=opener.open(urllib.request.Request(BASE+suffix,headers=headers),timeout=30)
                except urllib.error.HTTPError as e: response=e
                with response:
                    response_headers={k:v for k,v in response.headers.items() if k.lower() not in ('transfer-encoding','connection','content-length')}
                    route.fulfill(status=response.status,headers=response_headers,body=response.read())
            page.route('**/*',relay)
            url=f'http://{host}/{locale}/pricing'
            assert page.goto(url,wait_until='networkidle').status==200
            select=page.locator('#currency-display');assert select.input_value()==('INR' if host.endswith('.com') else 'GEL')
            assert page.locator('main').get_by_text('281.05' if host.endswith('.com') else '7.75',exact=False).count()>0
            select.select_option('USD');assert page.url.endswith('?currency=USD')
            page.locator('#paid-seats').select_option('1');assert page.locator('[data-plan=starter] [data-testid=founding-total]').inner_text()=='$3';assert page.locator('[data-plan=team] [data-testid=founding-total]').count()==0
            page.locator('#paid-seats').select_option('10');assert page.locator('[data-plan=team] [data-testid=founding-total]').inner_text()=='$50';assert page.locator('[data-plan=team] [data-testid=renewal-total]').inner_text()=='$60';assert page.locator('[data-plan=business] [data-testid=founding-total]').inner_text()=='$80'
            for amount in ('$3','$5','$8','$4','$6','$10'): assert page.locator('main').get_by_text(amount,exact=True).count()>=1,(host,locale,amount)
            select.select_option('EUR');assert page.locator('main').get_by_text('2.83',exact=False).count()>0
            page.reload(wait_until='networkidle');assert select.input_value()=='EUR'
            mode['failure']=True;page.reload(wait_until='networkidle');assert page.locator('main').get_by_text('$3',exact=True).count()>=1
            mode['failure']=False
            for suffix in ('','/features','/pricing','/cora','/contact','/why'):
                assert page.goto(f'http://{host}/{locale}{suffix}',wait_until='networkidle').status==200,(host,locale,suffix)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),(host,locale,suffix,page.evaluate('document.documentElement.scrollWidth'))
                if suffix=='':
                    toggle=page.get_by_role('button',name='Cora',exact=True);toggle.click();assert toggle.get_attribute('aria-pressed')=='true';assert page.locator('main a[href="/ecosystem/workspace/cora-pilot-sample.png"]').count()>=1
                    page.get_by_role('button',name='Mail',exact=True).click();assert page.get_by_role('button',name='Mail',exact=True).get_attribute('aria-pressed')=='true'
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
                    assert page.locator('main img[src="/ecosystem/workspace/mail-mobile-sample.png"]').first.is_visible()
                    assert not page.locator('main img[src="/ecosystem/workspace/mail-pilot-sample.png"]').first.is_visible()
                if suffix=='/why':
                    assert page.locator('main h1').count()==1
                    assert page.locator('[class*=whyBenefits] article').count()==7
                    assert page.locator('[class*=whyBenefits] article h3').evaluate_all('(els)=>els.every(e=>e.getBoundingClientRect().width>140)')
                    assert page.locator('main a[href="/'+locale+'/pricing"]').count()>=1
                if suffix=='/pricing':
                    assert page.locator('main article').count()>=3
                    assert page.locator('main table tbody tr').count()==7
            for width in (768,1280,1440):
                page.set_viewport_size({'width':width,'height':900})
                page.goto(url,wait_until='networkidle');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),(host,locale,width)
                page.goto(f'http://{host}/{locale}/why',wait_until='networkidle');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),(host,locale,width)
            assert not failures,failures
            print('PASS',host,locale,'currency defaults, override, fallback, routes and mobile/desktop fit',flush=True)
            if locale=='en' and host.endswith('.com'):
                page.screenshot(path='/tmp/crewglobe-v2-why-desktop.png',full_page=True)
                page.goto(f'http://{host}/{locale}',wait_until='networkidle');assert page.locator('main img[src="/ecosystem/workspace/mail-pilot-sample.png"]').first.is_visible();assert not page.locator('main img[src="/ecosystem/workspace/mail-mobile-sample.png"]').first.is_visible();page.screenshot(path='/tmp/crewglobe-v2-home-desktop.png',full_page=True)
                page.set_viewport_size({'width':390,'height':844});page.goto(url+'?currency=USD',wait_until='networkidle');page.screenshot(path='/tmp/crewglobe-v2-pricing-mobile.png',full_page=True)
            page.close()
    browser.close()
