import{readdirSync as d,readFileSync as r,writeFileSync as w}from"fs"
let{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env
for(let f of d(I))if(f.endsWith(".in"))w(O+"/"+f.slice(0,-2)+"out",r(I+"/"+f,"utf8").replace(/[a-zA-Z]/g,c=>c<"a"?c.toLowerCase():c.toUpperCase()).replace(/\n*$/,"\n"))
