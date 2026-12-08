import {spawn} from 'node:child_process';
// Accept standard preview flags and translate them to Next.js CLI options.
const input=process.argv.slice(2), forwarded=['dev'];
for(let i=0;i<input.length;i++){
 const arg=input[i];
 if(arg==='--host')forwarded.push('--hostname',input[++i]);
 else if(arg==='--strictPort')continue;
 else forwarded.push(arg);
}
const child=spawn(process.execPath,['node_modules/next/dist/bin/next',...forwarded],{stdio:'inherit'});
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>child.kill(signal));
child.on('exit',code=>process.exit(code??0));
