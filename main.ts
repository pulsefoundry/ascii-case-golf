import { readFileSync, writeFileSync, globSync } from 'node:fs';
for (const name of globSync('/input/*')) writeFileSync('/out' + name.slice(3, -2) + 'out', readFileSync(name).map(x=>(x|32)-97>>>0>25? x: x^32));
