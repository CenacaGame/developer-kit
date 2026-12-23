// Server only. Copy this module into your game's backend. Node 20+, standard fetch.
export function createCenaca({gameId,serverKey,platform="https://game.cenaca.com"}){
  if(!gameId||!serverKey)throw new Error("Set CENACA_GAME_ID and CENACA_GAME_KEY on the game server");
  const origin=new URL(platform).origin;
  async function request(route,body){
    const r=await fetch(origin+"/developer/v1/"+route,{method:body?"POST":"GET",headers:{Authorization:"Bearer "+serverKey,...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined,redirect:"error",cache:"no-store",signal:AbortSignal.timeout(15000)});
    const data=await r.json().catch(()=>null);
    if(!r.ok||!data)throw Object.assign(Error(data?.error||"Cenaca returned an unavailable or invalid response"),{status:r.ok?502:r.status});
    return data;
  }
  const getPlayerPayoutPage=({cid,from,network,token,amount,txHash,cursor})=>
    request("player-payout-status",{cid,from,network,token,amount,txHash,cursor});
  return Object.freeze({
    loginUrl(state){if(!/^[A-Za-z0-9_-]{32,96}$/.test(state))throw Error("A fresh browser-bound login state is required");return origin+"/#connect/"+encodeURIComponent(gameId)+"/"+state;},
    authorizeUrl({state,challenge}){if(!/^[A-Za-z0-9_-]{32,96}$/.test(state)||!/^[A-Za-z0-9_-]{43}$/.test(challenge))throw Error("Use fresh browser-bound state and S256 PKCE");return origin+"/authorize?"+new URLSearchParams({game:gameId,state,challenge});},
    exchangeAccess:({code,verifier})=>request("access/exchange",{code,verifier}),
    // Relay addresses only. Creators pay from their own external wallet after verifying the CID.
    getPlayerAddresses:cid=>request("player-addresses",{cid}),
    getPlayerPayoutPage,
    // The same shape for one hash or all matches. Empty does not mean failed.
    async getPlayerPayoutStatus(query){
      const records=[],seen=new Set();
      let cursor;
      do{
        const page=await getPlayerPayoutPage({...query,cursor});
        if(!Array.isArray(page.records)||page.nextCursor!==null&&
          (typeof page.nextCursor!=="string"||!page.nextCursor||seen.has(page.nextCursor)||query.txHash!==undefined))
          throw Error("Invalid payout page");
        records.push(...page.records);
        cursor=page.nextCursor;
        seen.add(cursor);
      }while(cursor);
      return {records};
    },
    beginDeviceLogin:()=>request("device/begin",{}),
    pollDeviceLogin:deviceCode=>request("device/poll",{device_code:deviceCode}),
    verifyAccess:accessToken=>request("access/verify",{access_token:accessToken}),
    exchange:({code,state})=>request("session",{game:gameId,code,state}),
    createOrder:({playerSession,orderRef,item,amount})=>request("orders",{player_session:playerSession,order_ref:orderRef,item,amount,currency:"USD"}),
    getOrder:id=>request("orders/"+encodeURIComponent(id)),
    async getOrders(ids){
      if(!Array.isArray(ids)||!ids.length||ids.length>1000)throw Error("Supply 1 to 1000 distinct order IDs");
      const requested=[...ids];
      if(new Set(requested).size!==requested.length||!requested.every(id=>typeof id==="string"&&/^ord_[a-f0-9]{40}$/.test(id)))
        throw Error("Supply 1 to 1000 distinct order IDs");
      const byId=new Map();
      // A request must account for every ID once, including IDs not found.
      // Never expose a partial result after a malformed page or a failed call.
      const invalid=()=>Object.assign(Error("Invalid Cenaca order batch"),{status:502});
      for(let i=0;i<requested.length;i+=100){
        const batch=requested.slice(i,i+100),remaining=new Set(batch);
        const {orders,missing}=await request("orders/batch",{ids:batch});
        if(!Array.isArray(orders)||!Array.isArray(missing)||orders.length+missing.length!==batch.length)throw invalid();
        for(const row of orders){
          if(row?.game!==gameId||!remaining.delete(row.id))throw invalid();
          byId.set(row.id,row);
        }
        for(const id of missing)if(!remaining.delete(id))throw invalid();
        if(remaining.size)throw invalid();
      }
      return {orders:requested.filter(id=>byId.has(id)).map(id=>byId.get(id)),missing:requested.filter(id=>!byId.has(id))};
    }
  });
}
