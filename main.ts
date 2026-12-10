let f=require('fs'),i='/input/',d=f.readdirSync(i)[0]
f.writeFileSync('/output/'+d.slice(0,-2)+'out',(f.readFileSync(i+d)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
