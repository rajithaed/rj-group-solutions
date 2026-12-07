import asyncio,json
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(headless=True)
  c=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1')
  page=await c.new_page()
  for label,url in [('source','https://www.rjgroupltd.co.uk/'),('preview','http://localhost:8080/')]:
   await page.goto(url,wait_until='domcontentloaded');await page.get_by_role('button',name='Open navigation menu').click();await page.wait_for_timeout(800)
   data=await page.evaluate('''()=>Object.fromEntries(['#MENU_AS_CONTAINER','#container-MENU_AS_CONTAINER','#bgLayers_MENU_AS_CONTAINER .LNYVZi','#MENU_AS_CONTAINER_EXPANDABLE_MENU','#MENU_AS_CONTAINER_TOGGLE','.G7GdaI'].map(s=>{const e=document.querySelector(s),c=getComputedStyle(e);return [s,{html:e.outerHTML.slice(0,1500),bg:c.backgroundColor,font:c.font,position:c.position,z:c.zIndex,opacity:c.opacity,variables:['--menu-height','--fnt','--txt','--txts','--above-all-in-container','--above-all-z-index'].map(v=>[v,c.getPropertyValue(v)])}]}))''')
   print(label,json.dumps(data));await page.screenshot(path=f'/tmp/browser/rj-final/{label}-menu.png')
  await b.close()
asyncio.run(main())
