// Offline-first local storage adapter. No account, login, cloud database, or network required.
(() => {
  const PREFIX = 'centsible:v1:';
  const read = k => { try { return JSON.parse(localStorage.getItem(PREFIX+k) || 'null'); } catch { return null; } };
  const write = (k,v) => { try { localStorage.setItem(PREFIX+k, JSON.stringify(v)); } catch(e) { throw new Error('Device storage is full. Download a backup and remove large receipt files.'); } };
  const notify = path => window.dispatchEvent(new CustomEvent('centsible:change', {detail:path}));
  const ref = path => ({
    get: async () => { const v=read(path); return {exists:v!==null, data:()=>v}; },
    set: async v => { write(path,v); notify(path); },
    update: async patch => { const old=read(path)||{}; write(path,{...old,...patch, ...(old.items&&patch.items?{items:{...old.items,...patch.items}}:{})}); notify(path); },
    delete: async () => { localStorage.removeItem(PREFIX+path); notify(path); }
  });
  const db = {
    doc: ref,
    collection: path => ({
      doc: id => ref(path+'/'+id),
      onSnapshot: (next,error) => {
        const emit=()=>{ try { const docs=[]; const p=PREFIX+path+'/'; for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i); if(k&&k.startsWith(p)){const id=k.slice(p.length); const v=read(path+'/'+id); if(v!==null) docs.push({id,data:()=>v});}} next({docs,metadata:{fromCache:false}}); } catch(e){ if(error) error(e); } };
        emit();
        const listener=e=>{ if(!e.detail || e.detail.startsWith(path+'/')) emit(); };
        window.addEventListener('centsible:change',listener);
        window.addEventListener('storage',emit);
        return ()=>{window.removeEventListener('centsible:change',listener);window.removeEventListener('storage',emit);};
      }
    })
  };
  window.host = {use: async name => name==='db'?db:name==='user'?{id:async()=>'local-device'}:name==='downloads'?{save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);return {status:'saved'};}}:null};
})();
