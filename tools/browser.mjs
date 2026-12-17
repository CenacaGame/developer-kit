// Browser only: copy into the game and call before your hash router starts.
// Receives only one-use credentials. Never put the game server key in this file.
export async function finishCenacaLogin({exchangePath="/auth/cenaca/exchange",startPath="/auth/cenaca/start"}={}){
  const raw=location.hash.slice(1),m=/(?:^|&)cenaca_game=([a-f0-9-]{36})&cenaca_code=([a-f0-9]{64})(?:&cenaca_state=([A-Za-z0-9_-]{32,96}))?$/.exec(raw);
  if(!m)return null;const original=raw.slice(0,m.index);
  history.replaceState(null,"",location.pathname+location.search+(original?"#"+original:""));
  if(!m[3]){location.assign(startPath);return null;} // A catalog launch: first establish this browser's game session.
  const r=await fetch(exchangePath,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({game:m[1],code:m[2],state:m[3]})});
  if(!r.ok)throw Error("Sign-in expired. Start again from the game's sign-in button.");return (await r.json()).player;
}
