const DB_NAME="mon-fitness-v2";
const DB_VERSION=1;
export const STORES=["exercises","workouts","programs","history","active","settings"];
let dbPromise;
export function openDB(){
 if(dbPromise)return dbPromise;
 dbPromise=new Promise((resolve,reject)=>{
  const request=indexedDB.open(DB_NAME,DB_VERSION);
  request.onupgradeneeded=()=>{const db=request.result;for(const name of STORES)if(!db.objectStoreNames.contains(name))db.createObjectStore(name,{keyPath:"id"});};
  request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>{db.close();dbPromise=null;};resolve(db);};
  request.onerror=()=>{dbPromise=null;reject(request.error);};
  request.onblocked=()=>{dbPromise=null;reject(new Error("La base de données est utilisée dans un autre onglet. Ferme les autres fenêtres de MON FITNESS puis réessaie."));};
 });
 return dbPromise;
}
function requestResult(request){return new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
export async function all(store){const db=await openDB();return requestResult(db.transaction(store,"readonly").objectStore(store).getAll());}
export async function get(store,id){const db=await openDB();return requestResult(db.transaction(store,"readonly").objectStore(store).get(id));}
export async function put(store,value){const db=await openDB();const tx=db.transaction(store,"readwrite");tx.objectStore(store).put(value);return new Promise((resolve,reject)=>{tx.oncomplete=()=>resolve(value);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Écriture annulée"));});}
export async function remove(store,id){const db=await openDB();const tx=db.transaction(store,"readwrite");tx.objectStore(store).delete(id);return new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Suppression annulée"));});}
export async function clear(store){const db=await openDB();const tx=db.transaction(store,"readwrite");tx.objectStore(store).clear();return new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Nettoyage annulé"));});}
export async function exportAll(){const data={};for(const store of STORES)data[store]=await all(store);return{schemaVersion:1,app:"MON FITNESS",exportedAt:new Date().toISOString(),data};}
export async function importAll(payload){
 if(!payload||payload.schemaVersion!==1||!payload.data||typeof payload.data!=="object")throw new Error("Format de sauvegarde non reconnu.");
 for(const store of STORES){if(!Array.isArray(payload.data[store]))throw new Error("Sauvegarde incomplète : données "+store+" absentes.");for(const item of payload.data[store])if(!item||typeof item.id!=="string")throw new Error("Entrée invalide dans "+store+".");}
 const db=await openDB(),tx=db.transaction(STORES,"readwrite");
 for(const store of STORES){const objectStore=tx.objectStore(store);objectStore.clear();for(const item of payload.data[store])objectStore.put(item);}
 return new Promise((resolve,reject)=>{tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Restauration annulée"));});
}
export const uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
