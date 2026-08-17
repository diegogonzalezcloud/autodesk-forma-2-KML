(function(global){
  'use strict';
  const AUTH='https://developer.api.autodesk.com/authentication/v2';
  const API='https://developer.api.autodesk.com';
  const store=window.sessionStorage;
  function b64url(bytes){return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
  function randomString(){const b=new Uint8Array(48);crypto.getRandomValues(b);return b64url(b);}
  async function challenge(verifier){return b64url(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)));}
  async function login(clientId,redirectUri){const verifier=randomString(),state=randomString();store.setItem('formaKml.pkceVerifier',verifier);store.setItem('formaKml.pkceState',state);store.setItem('formaKml.apsClientId',clientId);store.setItem('formaKml.apsRedirect',redirectUri);const u=new URL(AUTH+'/authorize');u.search=new URLSearchParams({response_type:'code',client_id:clientId,redirect_uri:redirectUri,scope:'data:read',state,code_challenge:await challenge(verifier),code_challenge_method:'S256'}).toString();location.assign(u.toString());}
  async function handleCallback(){const q=new URLSearchParams(location.search),code=q.get('code');if(!code)return false;const state=q.get('state');if(!state||state!==store.getItem('formaKml.pkceState'))throw new Error('OAuth state mismatch.');const clientId=store.getItem('formaKml.apsClientId'),redirectUri=store.getItem('formaKml.apsRedirect'),verifier=store.getItem('formaKml.pkceVerifier');const body=new URLSearchParams({grant_type:'authorization_code',client_id:clientId,code,redirect_uri:redirectUri,code_verifier:verifier});const r=await fetch(AUTH+'/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded','Accept':'application/json'},body});if(!r.ok)throw new Error(`APS token request failed (${r.status}).`);const token=await r.json();store.setItem('formaKml.apsAccessToken',token.access_token);store.setItem('formaKml.apsExpiresAt',String(Date.now()+(token.expires_in||3600)*1000));history.replaceState({},document.title,redirectUri);return true;}
  function token(){const v=store.getItem('formaKml.apsAccessToken');const exp=Number(store.getItem('formaKml.apsExpiresAt')||0);return v&&Date.now()<exp-30000?v:null;}
  function disconnect(){['formaKml.apsAccessToken','formaKml.apsExpiresAt','formaKml.pkceVerifier','formaKml.pkceState'].forEach(k=>store.removeItem(k));}
  async function apiGet(path){const tk=token();if(!tk)throw new Error('Not connected to APS.');const r=await fetch(API+path,{headers:{Authorization:`Bearer ${tk}`,Accept:'application/json'}});if(!r.ok){let detail='';try{detail=await r.text();}catch{}throw new Error(`APS API ${r.status}: ${detail||r.statusText}`);}return r.json();}
  function pageItems(data){if(Array.isArray(data))return data;if(Array.isArray(data.results))return data.results;if(Array.isArray(data.data))return data.data;if(Array.isArray(data.items))return data.items;return [];}
  async function getAllAssets(projectId){let offset=0,all=[];const limit=200;for(let i=0;i<100;i++){const path=`/construction/assets/v2/projects/${encodeURIComponent(projectId)}/assets?limit=${limit}&offset=${offset}`;const data=await apiGet(path),items=pageItems(data);all=all.concat(items);if(items.length<limit)break;offset+=items.length;}return all;}
  async function getAllCustomAttributes(projectId){let offset=0,all=[];const limit=500;for(let i=0;i<100;i++){const path=`/construction/assets/v1/projects/${encodeURIComponent(projectId)}/custom-attributes?limit=${limit}&offset=${offset}`;const data=await apiGet(path),items=pageItems(data);all=all.concat(items);if(items.length<limit)break;offset+=items.length;}return all;}
  function definitionMap(definitions){const map=new Map();(definitions||[]).forEach(d=>{const id=d.id||d.attributeDefinitionId||d.customAttributeId||d.definitionId;const name=d.name||d.title||d.displayName||d.attributeName;if(id&&name)map.set(String(id),String(name));});return map;}
  function attrPairs(asset,definitions){const raw=asset.customAttributes||asset.customAttributeValues||asset.attributes||[];const defs=definitions instanceof Map?definitions:definitionMap(definitions);const out={};const put=(candidate,value,fallback)=>{const id=candidate?.attributeDefinitionId||candidate?.customAttributeId||candidate?.definitionId||candidate?.id||fallback;const direct=candidate?.name||candidate?.title||candidate?.displayName||candidate?.attributeName;const name=direct||(id!=null?defs.get(String(id)):null)||fallback;if(name!=null&&value!==undefined&&value!==null)out[String(name)]=value;};if(Array.isArray(raw)){raw.forEach(a=>{if(a&&typeof a==='object')put(a,a.value??a.displayValue??a.text??a.numberValue??a.stringValue);});}else if(raw&&typeof raw==='object'){Object.entries(raw).forEach(([k,v])=>{if(v&&typeof v==='object')put(v,v.value??v.displayValue??v.text??v.numberValue??v.stringValue,k);else{const name=defs.get(String(k))||k;out[name]=v;}});}return out;}
  function getAttrCI(row,name){const key=Object.keys(row).find(k=>k.trim().toLowerCase()===name.toLowerCase());return key?row[key]:undefined;}
  function normalizeAsset(asset,definitions){const attrs=attrPairs(asset,definitions);const categoryObj=asset.category||asset.assetCategory||{};const categoryId=asset.categoryId||categoryObj.id||asset.assetCategoryId||'';const categoryName=asset.categoryName||categoryObj.name||categoryObj.displayName||asset.categoryPath||'Uncategorized';const row={
    'B3F ID':asset.id||asset.assetId||asset.uuid||'',
    'Name':asset.name||asset.displayName||asset.title||'',
    'Category':categoryName,
    'Description':asset.description||'',
    'Location':asset.location?.name||asset.locationName||asset.location||'',
    'Status':asset.status?.name||asset.statusName||asset.status||'',
    ...attrs
  };
  const lat=getAttrCI(row,'Latitude'),lon=getAttrCI(row,'Longitude');
  if(lat!==undefined&&row.Latitude===undefined)row.Latitude=lat;if(lon!==undefined&&row.Longitude===undefined)row.Longitude=lon;
  return{raw:asset,row,categoryId:String(categoryId||''),categoryName:String(categoryName||'Uncategorized'),hasGeo:Number.isFinite(FormaKml.normalizeNumber(lat))&&Number.isFinite(FormaKml.normalizeNumber(lon))};}
  global.FormaAps={login,handleCallback,token,disconnect,getAllAssets,getAllCustomAttributes,definitionMap,normalizeAsset};
})(window);
