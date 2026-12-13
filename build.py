e=open('engine.js').read().replace("if(typeof module!=='undefined') module.exports={answer,SRC,S};","")
p=open('page.html').read().replace('/*ENGINE*/',e)
open('artifact.html','w').write(p)
open('index.html','w').write('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>body{margin:0}</style></head><body>'+p+'</body></html>')
