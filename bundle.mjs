// The Plandalf SDK looks for its own script by name, so this file can't be called plandalf.js.
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
const licenses=['lit','lit-element','lit-html','@lit/reactive-element'].map(name=>name+'\n'+readFileSync('node_modules/'+name+'/LICENSE','utf8'))
await build({entryPoints:['src/plain.js'],bundle:true,minify:true,outfile:'plandalf-elements.js',banner:{js:'/*!\n'+licenses.join('\n')+'\n*/'}})
