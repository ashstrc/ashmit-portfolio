import {defineConfig} from 'vite';
import {spawn} from 'node:child_process';
export default defineConfig({
  build:{manifest:true},
  plugins:[{
    name:'local-analytics',
    configureServer(server){
      const backend=spawn(process.execPath,['server/index.mjs'],{stdio:'inherit',env:{...process.env,PORT:'4173',GUESTBOOK_DEV_HOST:'localhost:'+String(server.config.server.port||5173)}});
      backend.on('error',error=>server.config.logger.error(String(error)));
      backend.on('exit',code=>{if(code)server.config.logger.warn('Analytics backend exited: '+code)});
      server.httpServer?.once('close',()=>backend.kill());
    }
  }],
  server:{proxy:{'/api':'http://127.0.0.1:4173'}}
});
