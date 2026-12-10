f=require('fs'),[i]=f.readdirSync(d='/input/')
f.writeFileSync(`/output/${i.slice(0,-2)}out`,(f.readFileSync(d+i)+'').replace(/\d+\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
