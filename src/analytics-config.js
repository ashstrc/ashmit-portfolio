// A public endpoint, never a credential. Local Node mode always stays same-origin.
export function analyticsEndpoint(staticHosting,configured=''){
 if(!staticHosting)return '/api/visits';
 if(!configured)return null;
 try{
  const url=new URL(configured);
  if(url.protocol!=='https:'||url.username||url.password||url.port||url.pathname!=='/'||url.search||url.hash||!url.hostname.endsWith('.workers.dev')||url.hostname.split('.').length<4)return null;
  return url.origin+'/api/visits';
 }catch{return null}
}
