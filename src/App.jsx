import { useState } from "react";

const PRODUCTS = [
  "PALETA CHOCO MANI 32/1","PALETA FUDGE BIZCOCHO 24/1","PALETA FUDGE CHOCOLATE 24/1",
  "COPA BON DE FRESA 16/1","PALETA CHINOLA CREMA 24/1","PALETA FRESA CREMA 24/1",
  "PALETA CHOCO C. DULCE DE LECHE 32/1","PALETAS BONICE 24/1",
  "HELADO FRESA C-3.5 ONZ CAJA 24/1","HELADO CHOCOLATE C-3.5 ONZ CAJA 24/1",
  "PALETA CHOCO CREMA 32/1","HELADO VAINILLA C-3.5 ONZ CAJA 24/1",
  "COPA BON CHIPS DE CHOCOLATE 16/1","MORDISKO CLASICO 24/1",
  "SANDWICH BON VAINILLA 24/1","MAGNUM ALMENDRAS 25/1","MAGNUM CLASICO 25/1",
  "PALETA CHOCO CHOCO 32/1","HELADO DE BIZCOCHO 1 PINTA 6/1",
  "HELADO DE FRESA 1 PINTA 6/1","HELADO DE VAINILLA 1 PINTA 6/1",
  "HELADO RON PASA DE 1 PINTA 6/1","PALETA DE FRAMBUESA 36/1",
  "PALETA DE AGUA MANZANA 36/1","PALETA DE AGUA CHERRY 36/1","PALETA DE UVA 36/1",
  "PALETA CHOCO CREMA DON ALFONSO 32/1","PALETA NATURAL DE COCO 24/1",
  "PALETA NATURAL DE FRESA 24/1","PALETA NATURAL DE CHINOLA 24/1",
];
const fakeScan=[
  {codigo:"7501055300911",nombre:"PALETA CHOCO MANI 32/1"},
  {codigo:"7501234567890",nombre:"PALETA FUDGE BIZCOCHO 24/1"},
  {codigo:"7509876543210",nombre:"HELADO FRESA C-3.5 ONZ CAJA 24/1"},
  {codigo:"7500123456789",nombre:"MAGNUM ALMENDRAS 25/1"},
  {codigo:"7501111222333",nombre:"PALETA NATURAL DE COCO 24/1"},
];
const todayStr=()=>new Date().toLocaleDateString("es-DO");
const timeStr=()=>new Date().toLocaleTimeString("es-DO",{hour:"2-digit",minute:"2-digit"});
const C={
  bg:"#0a0c14",surface:"#12151f",card:"#1a1e2e",
  cajas:"#f59e0b",unidades:"#3b82f6",success:"#10b981",
  text:"#f1f5f9",muted:"#64748b",border:"#252840",
  whatsapp:"#25D366",danger:"#ef4444",
  sobrantes:"#f97316",vueltas:"#a855f7",reportes:"#06b6d4",
};
const mergeByProduct=(lista)=>{
  const map={};
  lista.forEach(r=>{
    if(!map[r.nombre]) map[r.nombre]={id:r.id,nombre:r.nombre,cajas:null,unidades:null,hora:r.hora,fecha:r.fecha,compartido:false,recibido:false,despachado:false};
    if(r.cajas!=null) map[r.nombre].cajas=(map[r.nombre].cajas||0)+r.cajas;
    if(r.unidades!=null) map[r.nombre].unidades=(map[r.nombre].unidades||0)+r.unidades;
    if(r.compartido) map[r.nombre].compartido=true;
    if(r.recibido) map[r.nombre].recibido=true;
    if(r.despachado) map[r.nombre].despachado=true;
  });
  return Object.values(map);
};
function doPrint(title,fecha,rows,cols){
  const html=`<html><head><title>${title}</title><style>body{font-family:monospace;padding:24px;color:#000;font-size:13px}h2{text-align:center;margin:0 0 4px}.sub{text-align:center;color:#666;margin-bottom:20px;font-size:12px}table{width:100%;border-collapse:collapse}th{background:#1a1a1a;color:#fff;padding:9px;font-size:11px;text-align:left}td{border:1px solid #ddd;padding:8px;font-size:12px}tr:nth-child(even){background:#f8f8f8}.foot{margin-top:20px;text-align:center;font-size:11px;color:#aaa}</style></head><body><h2>🧊 SPIKIN — ${title}</h2><p class="sub">📅 ${fecha} | ${rows.length} registros</p><table><thead><tr>${cols.map(c=>`<th>${c.label}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(c=>`<td>${r[c.key]??'—'}</td>`).join("")}</tr>`).join("")}</tbody></table><div class="foot">SPIKINSCAN v5.0</div></body></html>`;
  const w=window.open("","_blank");w.document.write(html);w.document.close();setTimeout(()=>w.print(),300);
}

/* ── SHARED ──────────────────────────────────────────────────── */
function BackBtn({onBack}){
  const [h,setH]=useState(false);
  return <button onClick={onBack} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,width:"100%",marginBottom:16,padding:"15px",background:h?"rgba(255,255,255,0.1)":"rgba(255,255,255,0.05)",border:"2px solid rgba(255,255,255,0.2)",borderRadius:14,color:C.text,cursor:"pointer",fontSize:15,fontWeight:900,letterSpacing:3,transition:"all 0.2s"}}>◀ VOLVER ATRÁS</button>;
}

function ScreenHeader({icon,title,color}){
  return <div style={{width:"100%",background:`${color||C.border}18`,borderBottom:`2px solid ${color||C.border}`,padding:"13px 20px",boxSizing:"border-box",display:"flex",alignItems:"center",gap:12,marginBottom:0}}>
    <span style={{fontSize:22}}>{icon}</span>
    <span style={{fontSize:15,fontWeight:900,letterSpacing:4,color:color||C.text}}>{title}</span>
  </div>;
}

function QuickSwitch({label,icon,color,onClick}){
  return <button onClick={onClick} style={{width:"100%",background:`${color}10`,border:`1px dashed ${color}`,borderRadius:10,padding:"11px",color,cursor:"pointer",fontSize:11,fontWeight:900,letterSpacing:2,marginBottom:12,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>{icon} CAMBIAR A {label} →</button>;
}

function Numpad({value,onChange,color}){
  return <>
    <div style={{background:C.card,border:`2px solid ${color}`,borderRadius:14,padding:"18px",textAlign:"center",marginBottom:14}}>
      <div style={{fontSize:10,color:C.muted,letterSpacing:3,marginBottom:8}}>CANTIDAD</div>
      <div style={{fontSize:52,fontWeight:900,color:value?color:C.border,letterSpacing:4}}>{value||"0"}</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9,marginBottom:14}}>
      {["1","2","3","4","5","6","7","8","9","00","0","⌫"].map(k=>(
        <button key={k} onClick={()=>k==="⌫"?onChange(value.slice(0,-1)):value.length<5&&onChange(value+k)} style={{background:k==="⌫"?"rgba(239,68,68,0.15)":C.card,border:`1px solid ${k==="⌫"?"rgba(239,68,68,0.5)":C.border}`,borderRadius:11,padding:"16px 10px",color:k==="⌫"?C.danger:C.text,fontSize:22,fontWeight:700,cursor:"pointer"}}>{k}</button>
      ))}
    </div>
  </>;
}

function ProductModal({onSelect,onClose,title="SELECCIONAR PRODUCTO",accentColor}){
  const [q,setQ]=useState("");
  const color=accentColor||C.unidades;
  const list=PRODUCTS.filter(p=>p.toLowerCase().includes(q.toLowerCase()));
  return <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",display:"flex",alignItems:"flex-end",zIndex:1000}}>
    <div style={{width:"100%",maxWidth:420,margin:"0 auto",background:C.surface,borderRadius:"22px 22px 0 0",padding:"20px 20px 30px",maxHeight:"78vh",display:"flex",flexDirection:"column",boxSizing:"border-box"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <span style={{fontSize:13,fontWeight:900,letterSpacing:2,color}}>{title}</span>
        <button onClick={onClose} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:22}}>✕</button>
      </div>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar..." style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:"11px 14px",color:C.text,fontSize:13,marginBottom:12,outline:"none",width:"100%",boxSizing:"border-box"}}/>
      <div style={{overflowY:"auto",flex:1,display:"flex",flexDirection:"column",gap:6}}>
        {list.map(p=><button key={p} onClick={()=>onSelect(p)} style={{background:"none",border:`1px solid ${C.border}`,borderRadius:9,padding:"13px 16px",color:C.text,cursor:"pointer",textAlign:"left",fontSize:12}} onMouseEnter={e=>e.currentTarget.style.borderColor=color} onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>{p}</button>)}
      </div>
    </div>
  </div>;
}

function RenameModal({currentName,onConfirm,onClose}){
  const [val,setVal]=useState(currentName);
  return <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1001,padding:"0 20px"}}>
    <div style={{width:"100%",maxWidth:380,background:C.surface,borderRadius:18,padding:24,border:`2px solid ${C.cajas}`}}>
      <div style={{fontSize:12,fontWeight:900,color:C.cajas,letterSpacing:2,marginBottom:16}}>✏️ RENOMBRAR PRODUCTO</div>
      <input value={val} onChange={e=>setVal(e.target.value)} style={{width:"100%",background:C.card,border:`1px solid ${C.cajas}`,borderRadius:9,padding:"12px 14px",color:C.text,fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:16}}/>
      <div style={{display:"flex",gap:10}}>
        <button onClick={onClose} style={{flex:1,background:"transparent",border:`1px solid ${C.border}`,borderRadius:9,padding:"12px",color:C.muted,cursor:"pointer",fontSize:13,fontWeight:700}}>CANCELAR</button>
        <button onClick={()=>onConfirm(val)} style={{flex:2,background:C.cajas,border:"none",borderRadius:9,padding:"12px",color:"#000",fontSize:14,fontWeight:900,cursor:"pointer"}}>✅ CONFIRMAR</button>
      </div>
    </div>
  </div>;
}

/* ── CAJAS ───────────────────────────────────────────────────── */
function CajasScreen({onBack,onSave,onGoToUnidades}){
  const [step,setStep]=useState("scan");
  const [scanning,setScanning]=useState(false);
  const [scanned,setScanned]=useState(null);
  const [cajas,setCajas]=useState("");
  const [showManual,setShowManual]=useState(false);
  const [showRename,setShowRename]=useState(false);
  const doScan=()=>{setScanning(true);setTimeout(()=>{setScanned(fakeScan[Math.floor(Math.random()*fakeScan.length)]);setScanning(false);setStep("data");},2000);};
  return <div style={{width:"100%",boxSizing:"border-box"}}>
    <ScreenHeader icon="📦" title="CAJAS" color={C.cajas}/>
    <div style={{padding:"20px",boxSizing:"border-box"}}>
    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    {showManual&&<ProductModal title="ELEGIR MANUAL" accentColor={C.cajas} onSelect={n=>{setScanned({codigo:"MANUAL",nombre:n});setShowManual(false);setStep("data");}} onClose={()=>setShowManual(false)}/>}
    {showRename&&<RenameModal currentName={scanned?.nombre||""} onConfirm={n=>{setScanned(s=>({...s,nombre:n}));setShowRename(false);}} onClose={()=>setShowRename(false)}/>}
    <BackBtn onBack={onBack}/>
    <QuickSwitch icon="🔢" label="UNIDADES" color={C.unidades} onClick={onGoToUnidades}/>
    {step==="scan"&&<>
      <div style={{height:200,background:"#000",borderRadius:18,border:`2px solid ${C.cajas}`,position:"relative",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",marginBottom:14}}>
        {[["top","left"],["top","right"],["bottom","left"],["bottom","right"]].map(([v,h])=>(<div key={v+h} style={{position:"absolute",width:32,height:32,[v]:20,[h]:20,borderTop:v==="top"?`3px solid ${C.cajas}`:"none",borderBottom:v==="bottom"?`3px solid ${C.cajas}`:"none",borderLeft:h==="left"?`3px solid ${C.cajas}`:"none",borderRight:h==="right"?`3px solid ${C.cajas}`:"none"}}/>))}
        {scanning?<div style={{textAlign:"center"}}><div style={{width:50,height:50,border:`3px solid ${C.cajas}`,borderTopColor:"transparent",borderRadius:"50%",animation:"spin 0.8s linear infinite",margin:"0 auto 12px"}}/><div style={{color:C.cajas,fontSize:12,letterSpacing:3}}>ESCANEANDO...</div></div>:<div style={{textAlign:"center",opacity:0.3}}><div style={{fontSize:50}}>📷</div><div style={{color:C.muted,fontSize:11,letterSpacing:2,marginTop:8}}>LISTO PARA ESCANEAR</div></div>}
      </div>
      <button onClick={doScan} disabled={scanning} style={{width:"100%",background:C.cajas,border:"none",borderRadius:14,padding:"18px",color:"#000",fontSize:17,fontWeight:900,letterSpacing:4,cursor:"pointer",marginBottom:10}}>📷  ESCANEAR</button>
      <button onClick={()=>setShowManual(true)} style={{width:"100%",background:"transparent",border:`2px solid ${C.cajas}`,borderRadius:14,padding:"14px",color:C.cajas,fontSize:14,fontWeight:900,letterSpacing:3,cursor:"pointer"}}>📋  ELEGIR MANUAL</button>
    </>}
    {step==="data"&&scanned&&<>
      <div style={{background:C.card,borderRadius:18,border:`2px solid ${C.cajas}`,overflow:"hidden",marginBottom:16}}>
        <div style={{background:C.cajas,padding:"13px 18px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:20}}>✅</span><span style={{fontWeight:900,fontSize:13,letterSpacing:2,color:"#000"}}>{scanned.codigo==="MANUAL"?"PRODUCTO MANUAL":"CÓDIGO DETECTADO"}</span></div>
          <button onClick={()=>setShowRename(true)} style={{background:"rgba(0,0,0,0.2)",border:"none",borderRadius:8,padding:"5px 10px",color:"#000",cursor:"pointer",fontSize:11,fontWeight:900}}>✏️ RENOMBRAR</button>
        </div>
        {[{icon:"🔢",label:"CÓDIGO",value:scanned.codigo},{icon:"🏷️",label:"NOMBRE DEL PRODUCTO",value:scanned.nombre},{icon:"📅",label:"FECHA",value:todayStr()},{icon:"🕐",label:"HORA",value:timeStr()}].map(({icon,label,value})=>(
          <div key={label} style={{padding:"12px 18px",borderBottom:`1px solid ${C.border}`,display:"flex",flexDirection:"column",gap:3}}>
            <span style={{fontSize:10,color:C.muted,letterSpacing:2}}>{icon} {label}</span>
            <span style={{fontSize:14,fontWeight:700,color:C.text}}>{value}</span>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:10}}>
        <button onClick={()=>setStep("scan")} style={{flex:1,background:"transparent",border:`2px solid ${C.border}`,borderRadius:12,padding:"13px",color:C.muted,cursor:"pointer",fontSize:13,fontWeight:700}}>↩ ATRÁS</button>
        <button onClick={()=>setStep("count")} style={{flex:2,background:C.cajas,border:"none",borderRadius:12,padding:"13px",color:"#000",fontSize:14,fontWeight:900,letterSpacing:2,cursor:"pointer"}}>CONTINUAR →</button>
      </div>
    </>}
    {step==="count"&&<>
      <div style={{background:C.card,borderRadius:12,border:`1px solid ${C.border}`,padding:"12px 16px",marginBottom:14}}>
        <div style={{fontSize:10,color:C.muted,letterSpacing:2,marginBottom:4}}>PRODUCTO</div>
        <div style={{fontSize:13,fontWeight:700}}>{scanned?.nombre}</div>
      </div>
      <Numpad value={cajas} onChange={setCajas} color={C.cajas}/>
      <button onClick={()=>{onSave({...scanned,cajas:parseInt(cajas)||1,hora:timeStr()});setStep("scan");setScanned(null);setCajas("");}} style={{width:"100%",background:cajas?C.cajas:C.border,border:"none",borderRadius:12,padding:"18px",color:"#000",fontSize:16,fontWeight:900,letterSpacing:3,cursor:cajas?"pointer":"not-allowed"}}>💾 GUARDAR CAJA</button>
    </>}
    </div>
  </div>;
}

/* ── UNIDADES ────────────────────────────────────────────────── */
function UnidadesScreen({onBack,onSave,onGoToCajas}){
  const [nombre,setNombre]=useState(null);
  const [cantidad,setCantidad]=useState("");
  const [showPicker,setShowPicker]=useState(true);
  const [editMode,setEditMode]=useState(false);
  const [saved,setSaved]=useState(false);
  const guardar=()=>{
    if(!cantidad||!nombre)return;
    onSave({nombre,unidades:parseInt(cantidad),hora:timeStr()});
    setSaved(true);setTimeout(()=>{setSaved(false);setCantidad("");setNombre(null);setShowPicker(true);},1400);
  };
  return <div style={{width:"100%",boxSizing:"border-box"}}>
    <ScreenHeader icon="🔢" title="UNIDADES" color={C.unidades}/>
    <div style={{padding:"20px",boxSizing:"border-box"}}>
    {showPicker&&!nombre&&<ProductModal onSelect={n=>{setNombre(n);setShowPicker(false);}} onClose={()=>{setShowPicker(false);onBack();}}/>}
    {editMode&&<ProductModal onSelect={n=>{setNombre(n);setEditMode(false);}} onClose={()=>setEditMode(false)}/>}
    <BackBtn onBack={onBack}/>
    <QuickSwitch icon="📦" label="CAJAS" color={C.cajas} onClick={onGoToCajas}/>
    <div style={{background:C.card,borderRadius:12,border:`1px solid ${C.border}`,padding:"13px 16px",marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div style={{flex:1,marginRight:12}}>
        <div style={{fontSize:10,color:C.muted,letterSpacing:2,marginBottom:4}}>PRODUCTO SELECCIONADO</div>
        <div style={{fontSize:13,fontWeight:700,color:nombre?C.text:C.muted}}>{nombre||"— Ninguno —"}</div>
      </div>
      <button onClick={()=>setEditMode(true)} style={{background:C.unidades,border:"none",borderRadius:9,padding:"8px 13px",color:"#fff",cursor:"pointer",fontSize:11,fontWeight:900,whiteSpace:"nowrap"}}>✏️ EDITAR</button>
    </div>
    <Numpad value={saved?"":cantidad} onChange={setCantidad} color={C.unidades}/>
    {saved&&<div style={{textAlign:"center",fontSize:42,marginBottom:14}}>✅</div>}
    <button onClick={guardar} disabled={!cantidad||!nombre||saved} style={{width:"100%",background:cantidad&&nombre&&!saved?C.unidades:C.border,border:"none",borderRadius:12,padding:"18px",color:"#fff",fontSize:16,fontWeight:900,letterSpacing:3,cursor:cantidad&&nombre?"pointer":"not-allowed"}}>{saved?"✅ GUARDADO":"💾 GUARDAR UNIDADES"}</button>
    </div>
  </div>;
}

/* ── TABLA (Registro del Día) ────────────────────────────────── */
function TablaScreen({onBack,registros,setRegistros,fechaHoy}){
  const [fechaInput,setFechaInput]=useState("");
  const [fechaBuscada,setFechaBuscada]=useState(null);
  const [noResult,setNoResult]=useState(false);
  const [editRow,setEditRow]=useState(null);
  const [editCajas,setEditCajas]=useState("");
  const [editUnidades,setEditUnidades]=useState("");
  const [deleteRow,setDeleteRow]=useState(null);

  const buscar=()=>{
    if(!fechaInput)return;
    const [y,m,d]=fechaInput.split("-");const fmt=`${d}/${m}/${y}`;
    const found=registros.filter(r=>r.fecha===fmt);
    if(!found.length){setNoResult(true);setFechaBuscada(null);}else{setFechaBuscada(fmt);setNoResult(false);}
  };
  const fechaVer=fechaBuscada||fechaHoy;
  const listaRaw=registros.filter(r=>r.fecha===fechaVer);
  const lista=mergeByProduct(listaRaw);
  const rowColor=r=>{if(r.cajas!=null&&r.unidades!=null)return C.success;if(r.cajas!=null)return C.cajas;return C.unidades;};
  const markShared=()=>setRegistros(p=>p.map(r=>r.fecha===fechaVer?{...r,compartido:true}:r));
  const toggleChip=(nombre,field)=>{
    const allOn=listaRaw.filter(r=>r.nombre===nombre).every(r=>r[field]);
    setRegistros(p=>p.map(r=>r.nombre===nombre&&r.fecha===fechaVer?{...r,[field]:!allOn}:r));
  };
  const doDelete=()=>{
    setRegistros(p=>p.filter(r=>!(r.nombre===deleteRow&&r.fecha===fechaVer)));
    setDeleteRow(null);
  };
  const doEdit=()=>{
    setRegistros(p=>{
      const others=p.filter(r=>!(r.nombre===editRow.nombre&&r.fecha===fechaVer));
      const updated={id:Date.now(),nombre:editRow.nombre,cajas:editCajas!==''?parseInt(editCajas):null,unidades:editUnidades!==''?parseInt(editUnidades):null,fecha:fechaVer,hora:timeStr(),compartido:false,recibido:editRow.recibido,despachado:editRow.despachado};
      return [...others,updated];
    });
    setEditRow(null);
  };
  const doWhatsApp=()=>{
    const resumen=lista.map((r,i)=>`${i+1}. ${r.nombre}\n   📦 Cajas: ${r.cajas??"—"} | 🔢 Unid: ${r.unidades??"—"}`).join("\n");
    markShared();window.open(`https://wa.me/?text=${encodeURIComponent(`🧊 *DESPACHO SPIKIN*\n📅 ${fechaVer}\n\n${resumen}\n\n✅ Total: ${lista.length}`)}`,"_blank");
  };

  const inpStyle={width:"100%",background:C.card,borderRadius:9,padding:"12px",color:C.text,fontSize:20,fontWeight:900,outline:"none",boxSizing:"border-box",textAlign:"center"};

  return <div style={{width:"100%",boxSizing:"border-box"}}>
    <ScreenHeader icon="📋" title="REGISTRO DEL DÍA" color={C.unidades}/>
    <div style={{padding:"20px",boxSizing:"border-box"}}>

    {editRow&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.92)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1001,padding:"0 20px"}}>
      <div style={{width:"100%",maxWidth:380,background:C.surface,borderRadius:18,padding:22,border:`2px solid ${C.success}`}}>
        <div style={{fontSize:11,fontWeight:900,color:C.success,letterSpacing:2,marginBottom:6}}>✏️ EDITAR REGISTRO</div>
        <div style={{fontSize:11,color:C.muted,marginBottom:16,lineHeight:1.4}}>{editRow.nombre}</div>
        <div style={{display:"flex",gap:10,marginBottom:16}}>
          <div style={{flex:1}}>
            <div style={{fontSize:10,color:C.cajas,letterSpacing:2,marginBottom:6}}>📦 CAJAS</div>
            <input value={editCajas} onChange={e=>setEditCajas(e.target.value)} type="number" placeholder="—" style={{...inpStyle,border:`1px solid ${C.cajas}`}}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:10,color:C.unidades,letterSpacing:2,marginBottom:6}}>🔢 UNIDADES</div>
            <input value={editUnidades} onChange={e=>setEditUnidades(e.target.value)} type="number" placeholder="—" style={{...inpStyle,border:`1px solid ${C.unidades}`}}/>
          </div>
        </div>
        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>setEditRow(null)} style={{flex:1,background:"transparent",border:`1px solid ${C.border}`,borderRadius:9,padding:"12px",color:C.muted,cursor:"pointer",fontSize:13,fontWeight:700}}>CANCELAR</button>
          <button onClick={doEdit} style={{flex:2,background:C.success,border:"none",borderRadius:9,padding:"12px",color:"#000",fontSize:14,fontWeight:900,cursor:"pointer"}}>✅ GUARDAR</button>
        </div>
      </div>
    </div>}

    {deleteRow&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.92)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1001,padding:"0 20px"}}>
      <div style={{width:"100%",maxWidth:380,background:C.surface,borderRadius:18,padding:22,border:`2px solid ${C.danger}`}}>
        <div style={{fontSize:13,fontWeight:900,color:C.danger,letterSpacing:2,marginBottom:10}}>🗑️ CONFIRMAR BORRADO</div>
        <div style={{fontSize:12,color:C.muted,marginBottom:20,lineHeight:1.5}}>¿Borrar "{deleteRow}" del registro?</div>
        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>setDeleteRow(null)} style={{flex:1,background:"transparent",border:`1px solid ${C.border}`,borderRadius:9,padding:"12px",color:C.muted,cursor:"pointer",fontSize:13,fontWeight:700}}>CANCELAR</button>
          <button onClick={doDelete} style={{flex:2,background:C.danger,border:"none",borderRadius:9,padding:"12px",color:"#fff",fontSize:14,fontWeight:900,cursor:"pointer"}}>🗑️ SÍ, BORRAR</button>
        </div>
      </div>
    </div>}

    <BackBtn onBack={onBack}/>
    <div style={{display:"flex",gap:8,marginBottom:14}}>
      <input type="date" value={fechaInput} onChange={e=>{setFechaInput(e.target.value);setNoResult(false);}} style={{flex:1,background:"#ffffff",border:`2px solid ${C.unidades}`,borderRadius:9,padding:"14px 16px",color:"#0a0c14",fontSize:15,fontWeight:700,outline:"none",colorScheme:"light"}}/>
      <button onClick={buscar} style={{background:C.unidades,border:"none",borderRadius:9,padding:"14px 20px",color:"#fff",cursor:"pointer",fontSize:14,fontWeight:900,letterSpacing:1,whiteSpace:"nowrap",minWidth:100}}>🔍 BUSCAR</button>
    </div>
    {noResult&&<div style={{background:"rgba(239,68,68,0.1)",border:`1px solid ${C.danger}`,borderRadius:10,padding:"12px",marginBottom:14,color:C.danger,fontSize:12,letterSpacing:2,textAlign:"center"}}>⚠️ NO HAY REGISTROS PARA ESA FECHA</div>}
    {fechaBuscada&&<div style={{background:"rgba(59,130,246,0.1)",border:`1px solid ${C.unidades}`,borderRadius:12,padding:"14px 16px",marginBottom:14}}>
      <div style={{fontSize:11,color:C.unidades,letterSpacing:2,marginBottom:10}}>📅 VIENDO: {fechaBuscada}</div>
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>{setFechaBuscada(null);setFechaInput("");}} style={{flex:1,background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:"10px",color:C.text,cursor:"pointer",fontSize:11,fontWeight:900}}>📋 VER HOY</button>
        <button onClick={()=>{setFechaBuscada(null);setFechaInput("");}} style={{flex:1,background:C.success,border:"none",borderRadius:9,padding:"10px",color:"#000",cursor:"pointer",fontSize:11,fontWeight:900}}>✨ COMENZAR HOY</button>
      </div>
    </div>}

    {lista.length===0
      ?<div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"40px 20px",textAlign:"center"}}><div style={{fontSize:36,opacity:0.2,marginBottom:10}}>📋</div><div style={{color:C.muted,fontSize:12,letterSpacing:2}}>SIN REGISTROS HOY</div></div>
      :lista.map((r,i)=>(
        <div key={r.id||r.nombre} style={{background:i%2===0?C.card:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${rowColor(r)}`,borderRadius:i===0&&lista.length===1?"10px":i===0?"10px 10px 0 0":i===lista.length-1?"0 0 10px 10px":0,padding:"12px 14px",marginBottom:0}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
            <div style={{flex:1,marginRight:8}}>
              <div style={{fontSize:11,fontWeight:700,color:C.text,lineHeight:1.3}}>{r.nombre}</div>
              <div style={{display:"flex",gap:10,marginTop:4}}>
                {r.cajas!=null&&<span style={{fontSize:13,fontWeight:900,color:C.cajas}}>📦 {r.cajas}</span>}
                {r.unidades!=null&&<span style={{fontSize:13,fontWeight:900,color:C.unidades}}>🔢 {r.unidades}</span>}
                {r.hora&&<span style={{fontSize:9,color:C.muted}}>🕐 {r.hora}</span>}
              </div>
            </div>
            <div style={{display:"flex",gap:5,flexShrink:0}}>
              <button onClick={()=>{setEditRow(r);setEditCajas(r.cajas??'');setEditUnidades(r.unidades??'');}} style={{background:"rgba(16,185,129,0.15)",border:`1px solid ${C.success}`,borderRadius:6,padding:"6px 9px",color:C.success,cursor:"pointer",fontSize:12,fontWeight:900}}>✏️</button>
              <button onClick={()=>setDeleteRow(r.nombre)} style={{background:"rgba(239,68,68,0.15)",border:`1px solid ${C.danger}`,borderRadius:6,padding:"6px 9px",color:C.danger,cursor:"pointer",fontSize:12,fontWeight:900}}>🗑️</button>
            </div>
          </div>
          <div style={{display:"flex",gap:6}}>
            <button onClick={()=>toggleChip(r.nombre,"recibido")} style={{flex:1,background:r.recibido?"rgba(59,130,246,0.2)":"rgba(100,116,139,0.08)",border:`1px solid ${r.recibido?C.unidades:C.border}`,borderRadius:7,padding:"7px 4px",color:r.recibido?C.unidades:C.muted,cursor:"pointer",fontSize:10,fontWeight:900}}>{r.recibido?"✅ RECIBIDO":"📥 RECIBIR"}</button>
            <button onClick={()=>toggleChip(r.nombre,"despachado")} style={{flex:1,background:r.despachado?"rgba(245,158,11,0.2)":"rgba(100,116,139,0.08)",border:`1px solid ${r.despachado?C.cajas:C.border}`,borderRadius:7,padding:"7px 4px",color:r.despachado?C.cajas:C.muted,cursor:"pointer",fontSize:10,fontWeight:900}}>{r.despachado?"📤 DESPACHADO":"📤 DESPACHAR"}</button>
            <span style={{display:"flex",alignItems:"center",padding:"4px 7px",borderRadius:6,fontSize:9,fontWeight:900,background:r.compartido?"rgba(37,211,102,0.15)":"rgba(100,116,139,0.1)",color:r.compartido?C.whatsapp:C.muted,flexShrink:0}}>{r.compartido?"✓ ENV":"PEND"}</span>
          </div>
        </div>
      ))
    }

    {lista.length>0&&<div style={{marginTop:14}}>
      <div style={{display:"flex",gap:8,marginBottom:10}}>
        {[{l:"TOTAL CAJAS",v:lista.reduce((a,r)=>a+(r.cajas||0),0),c:C.cajas},{l:"TOTAL UNID.",v:lista.reduce((a,r)=>a+(r.unidades||0),0),c:C.unidades},{l:"DESPACHADOS",v:lista.filter(r=>r.despachado).length,c:C.success}].map(s=><div key={s.l} style={{flex:1,background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"10px 4px",textAlign:"center"}}><div style={{fontSize:22,fontWeight:900,color:s.c}}>{s.v}</div><div style={{fontSize:8,color:C.muted,letterSpacing:1,marginTop:2}}>{s.l}</div></div>)}
      </div>
      <div style={{display:"flex",gap:8}}>
        <button onClick={doWhatsApp} style={{flex:2,background:C.whatsapp,border:"none",borderRadius:12,padding:"15px",color:"#fff",fontSize:13,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>💬 WHATSAPP</button>
        <button onClick={()=>doPrint("REGISTRO DEL DÍA",fechaVer,lista,[{label:"PRODUCTO",key:"nombre"},{label:"CAJAS",key:"cajas"},{label:"UNIDADES",key:"unidades"},{label:"RECIBIDO",key:"recibido"},{label:"DESPACHADO",key:"despachado"}])} style={{flex:1,background:C.surface,border:`2px solid ${C.border}`,borderRadius:12,padding:"15px",color:C.text,fontSize:14,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>🖨️</button>
      </div>
    </div>}
    </div>
  </div>;
}

/* ── SOBRANTES ───────────────────────────────────────────────── */
function SobrantesScreen({onBack,sobrantes,setSobrantes,fechaHoy}){
  const [showAdd,setShowAdd]=useState(false);
  const [pickProduct,setPickProduct]=useState(false);
  const [nombre,setNombre]=useState(null);
  const [cantidad,setCantidad]=useState("");
  const lista=sobrantes.filter(s=>s.fecha===fechaHoy);
  const guardar=()=>{if(!nombre||!cantidad)return;setSobrantes(p=>[...p,{id:Date.now(),nombre,cantidad:parseInt(cantidad),fecha:fechaHoy,hora:timeStr(),compartido:false}]);setNombre(null);setCantidad("");setShowAdd(false);};
  const doWhatsApp=()=>{const msg=lista.map((r,i)=>`${i+1}. ${r.nombre} — x${r.cantidad}`).join("\n");setSobrantes(p=>p.map(s=>s.fecha===fechaHoy?{...s,compartido:true}:s));window.open(`https://wa.me/?text=${encodeURIComponent(`🧊 *SOBRANTES SPIKIN*\n📅 ${fechaHoy}\n\n${msg}\n\nTotal: ${lista.length}`)}`,"_blank");};
  return <div style={{width:"100%",boxSizing:"border-box"}}>
    <ScreenHeader icon="📦" title="SOBRANTES" color={C.sobrantes}/>
    <div style={{padding:"20px",boxSizing:"border-box"}}>
    {pickProduct&&<ProductModal title="ELEGIR PRODUCTO" accentColor={C.sobrantes} onSelect={n=>{setNombre(n);setPickProduct(false);}} onClose={()=>setPickProduct(false)}/>}
    <BackBtn onBack={onBack}/>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
      <div style={{fontSize:13,fontWeight:900,color:C.sobrantes,letterSpacing:3}}>SOBRANTES HOY</div>
      <button onClick={()=>setShowAdd(v=>!v)} style={{background:C.sobrantes,border:"none",borderRadius:9,padding:"9px 16px",color:"#000",cursor:"pointer",fontSize:13,fontWeight:900}}>+ AGREGAR</button>
    </div>
    {showAdd&&<div style={{background:C.card,border:`2px solid ${C.sobrantes}`,borderRadius:14,padding:16,marginBottom:14}}>
      <button onClick={()=>setPickProduct(true)} style={{width:"100%",background:"transparent",border:`1px solid ${C.sobrantes}`,borderRadius:9,padding:"12px",color:nombre?C.text:C.muted,cursor:"pointer",fontSize:12,fontWeight:700,marginBottom:10,textAlign:"left"}}>{nombre||"📋 ELEGIR PRODUCTO..."}</button>
      <Numpad value={cantidad} onChange={setCantidad} color={C.sobrantes}/>
      <button onClick={guardar} style={{width:"100%",background:nombre&&cantidad?C.sobrantes:C.border,border:"none",borderRadius:9,padding:"14px",color:"#000",fontSize:14,fontWeight:900,cursor:"pointer"}}>💾 GUARDAR SOBRANTE</button>
    </div>}
    {lista.length===0?<div style={{textAlign:"center",padding:"40px 0",color:C.muted,fontSize:12,letterSpacing:2}}><div style={{fontSize:36,opacity:0.2,marginBottom:10}}>📦</div>SIN SOBRANTES HOY</div>
    :lista.map((s,i)=><div key={s.id} style={{background:i%2===0?C.card:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${C.sobrantes}`,borderRadius:i===0&&lista.length===1?"10px":i===0?"10px 10px 0 0":i===lista.length-1?"0 0 10px 10px":0,padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div><div style={{fontSize:12,fontWeight:700}}>{s.nombre}</div>{s.hora&&<div style={{fontSize:9,color:C.muted,marginTop:2}}>🕐 {s.hora}</div>}</div>
      <div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:18,fontWeight:900,color:C.sobrantes}}>x{s.cantidad}</span><span style={{fontSize:9,padding:"3px 6px",borderRadius:5,fontWeight:900,background:s.compartido?"rgba(37,211,102,0.15)":"rgba(100,116,139,0.15)",color:s.compartido?C.whatsapp:C.muted}}>{s.compartido?"✓ ENV":"PEND"}</span></div>
    </div>)}
    {lista.length>0&&<div style={{display:"flex",gap:8,marginTop:16}}>
      <button onClick={doWhatsApp} style={{flex:2,background:C.whatsapp,border:"none",borderRadius:12,padding:"14px",color:"#fff",fontSize:13,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>💬 WHATSAPP</button>
      <button onClick={()=>doPrint("SOBRANTES",fechaHoy,lista,[{label:"PRODUCTO",key:"nombre"},{label:"CANTIDAD",key:"cantidad"},{label:"HORA",key:"hora"}])} style={{flex:1,background:C.surface,border:`2px solid ${C.border}`,borderRadius:12,padding:"14px",color:C.text,fontSize:14,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>🖨️</button>
    </div>}
    </div>
  </div>;
}

/* ── VUELTAS ─────────────────────────────────────────────────── */
function VueltasScreen({onBack,vueltas,setVueltas,fechaHoy,choferes}){
  const [showForm,setShowForm]=useState(false);
  const [pickProduct,setPickProduct]=useState(false);
  const [nombre,setNombre]=useState(null);
  const [observacion,setObservacion]=useState("");
  const [chofer,setChofer]=useState("");
  const [ficha,setFicha]=useState("");
  const lista=vueltas.filter(v=>v.fecha===fechaHoy);

  // Find chofer info by ficha
  const choferInfo=ficha?choferes.find(c=>c.ficha===ficha&&c.fecha===fechaHoy):null;

  const guardar=()=>{
    if(!nombre)return;
    setVueltas(p=>[...p,{id:Date.now(),nombre,observacion,chofer,ficha,fecha:fechaHoy,hora:timeStr(),compartido:false}]);
    setNombre(null);setObservacion("");setChofer("");setFicha("");setShowForm(false);
  };
  const doWhatsApp=()=>{
    const resumen=lista.map((v,i)=>[`${i+1}. ${v.nombre}`,v.chofer?`   👤 ${v.chofer}`:"",v.ficha?`   🪪 ${v.ficha}`:"",v.observacion?`   📝 ${v.observacion}`:""].filter(Boolean).join("\n")).join("\n\n");
    setVueltas(p=>p.map(v=>v.fecha===fechaHoy?{...v,compartido:true}:v));
    window.open(`https://wa.me/?text=${encodeURIComponent(`🧊 *DE VUELTAS SPIKIN*\n📅 ${fechaHoy}\n\n${resumen}\n\nTotal: ${lista.length}`)}`,"_blank");
  };
  const inp={width:"100%",background:C.card,border:`1px solid ${C.border}`,borderRadius:9,padding:"11px 14px",color:C.text,fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:10};
  return <div style={{width:"100%",boxSizing:"border-box"}}>
    <ScreenHeader icon="↩️" title="DE VUELTAS" color={C.vueltas}/>
    <div style={{padding:"20px",boxSizing:"border-box"}}>
    {pickProduct&&<ProductModal title="PRODUCTO DEVUELTO" accentColor={C.vueltas} onSelect={n=>{setNombre(n);setPickProduct(false);}} onClose={()=>setPickProduct(false)}/>}
    <BackBtn onBack={onBack}/>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
      <div style={{fontSize:13,fontWeight:900,color:C.vueltas,letterSpacing:3}}>DE VUELTAS HOY</div>
      <button onClick={()=>setShowForm(v=>!v)} style={{background:C.vueltas,border:"none",borderRadius:9,padding:"9px 16px",color:"#fff",cursor:"pointer",fontSize:13,fontWeight:900}}>+ AGREGAR</button>
    </div>
    {showForm&&<div style={{background:C.card,border:`2px solid ${C.vueltas}`,borderRadius:14,padding:16,marginBottom:14}}>
      <button onClick={()=>setPickProduct(true)} style={{width:"100%",background:"transparent",border:`1px solid ${C.vueltas}`,borderRadius:9,padding:"12px",color:nombre?C.text:C.muted,cursor:"pointer",fontSize:12,fontWeight:700,marginBottom:14,textAlign:"left"}}>{nombre||"📋 ELEGIR PRODUCTO..."}</button>
      <div style={{fontSize:10,color:C.muted,letterSpacing:2,marginBottom:6}}>👤 CHOFER <span style={{color:C.border}}>(OPCIONAL)</span></div>
      <input value={chofer} onChange={e=>setChofer(e.target.value)} placeholder="Nombre del chofer" style={inp}/>
      <div style={{fontSize:10,color:C.muted,letterSpacing:2,marginBottom:6}}>🪪 FICHA <span style={{color:C.border}}>(OPCIONAL)</span></div>
      <input value={ficha} onChange={e=>setFicha(e.target.value)} placeholder="Ej: 0042" style={inp}/>
      {/* Show linked chofer info */}
      {choferInfo&&<div style={{background:`${choferInfo.estado==="P"?C.success:C.danger}15`,border:`1px solid ${choferInfo.estado==="P"?C.success:C.danger}`,borderRadius:8,padding:"8px 12px",marginBottom:10,fontSize:11,color:choferInfo.estado==="P"?C.success:C.danger,fontWeight:900}}>
        {choferInfo.estado==="P"?"🟢":"🔴"} CHOFER #{choferInfo.ficha} — {choferInfo.estado==="P"?"PRESENTE":"LIBRE"} · 🕐 {choferInfo.hora}
      </div>}
      {ficha&&!choferInfo&&<div style={{background:"rgba(100,116,139,0.1)",border:`1px solid ${C.border}`,borderRadius:8,padding:"8px 12px",marginBottom:10,fontSize:11,color:C.muted}}>🪪 Ficha #{ficha} — no registrado hoy</div>}
      <div style={{fontSize:10,color:C.muted,letterSpacing:2,marginBottom:6}}>📝 OBSERVACIÓN <span style={{color:C.border}}>(OPCIONAL)</span></div>
      <textarea value={observacion} onChange={e=>setObservacion(e.target.value)} placeholder="¿Por qué fue devuelto?" rows={3} style={{...inp,resize:"none",lineHeight:1.5}}/>
      <button onClick={guardar} style={{width:"100%",background:nombre?C.vueltas:C.border,border:"none",borderRadius:9,padding:"13px",color:"#fff",fontSize:13,fontWeight:900,cursor:nombre?"pointer":"not-allowed"}}>💾 GUARDAR VUELTA</button>
    </div>}
    {lista.length===0?<div style={{textAlign:"center",padding:"40px 0",color:C.muted,fontSize:12,letterSpacing:2}}><div style={{fontSize:36,opacity:0.2,marginBottom:10}}>↩️</div>SIN VUELTAS HOY</div>
    :lista.map((v,i)=><div key={v.id} style={{background:i%2===0?C.card:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${C.vueltas}`,borderRadius:i===0&&lista.length===1?"10px":i===0?"10px 10px 0 0":i===lista.length-1?"0 0 10px 10px":0,padding:"13px 16px",marginBottom:1}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:v.chofer||v.observacion?6:0}}>
        <span style={{fontSize:12,fontWeight:900,color:C.text}}>{v.nombre}</span>
        <div style={{display:"flex",alignItems:"center",gap:6}}>{v.hora&&<span style={{fontSize:9,color:C.muted}}>🕐 {v.hora}</span>}<span style={{fontSize:9,padding:"3px 6px",borderRadius:5,fontWeight:900,background:v.compartido?"rgba(37,211,102,0.15)":"rgba(100,116,139,0.15)",color:v.compartido?C.whatsapp:C.muted}}>{v.compartido?"✓ ENV":"PEND"}</span></div>
      </div>
      {(v.chofer||v.ficha)&&<div style={{fontSize:11,color:C.muted,marginBottom:2}}>👤 {v.chofer} {v.ficha&&`| 🪪 ${v.ficha}`}</div>}
      {v.observacion&&<div style={{fontSize:11,color:C.muted,fontStyle:"italic"}}>📝 {v.observacion}</div>}
    </div>)}
    {lista.length>0&&<div style={{display:"flex",gap:8,marginTop:16}}>
      <button onClick={doWhatsApp} style={{flex:2,background:C.whatsapp,border:"none",borderRadius:12,padding:"14px",color:"#fff",fontSize:13,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>💬 WHATSAPP</button>
      <button onClick={()=>doPrint("DE VUELTAS",fechaHoy,lista,[{label:"PRODUCTO",key:"nombre"},{label:"CHOFER",key:"chofer"},{label:"FICHA",key:"ficha"},{label:"OBSERVACIÓN",key:"observacion"},{label:"HORA",key:"hora"}])} style={{flex:1,background:C.surface,border:`2px solid ${C.border}`,borderRadius:12,padding:"14px",color:C.text,fontSize:14,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>🖨️</button>
    </div>}
    </div>
  </div>;
}

/* ── CHOFERES ────────────────────────────────────────────────── */
function ChoferesScreen({onBack,choferes,setChoferes,fechaHoy}){
  const [ficha,setFicha]=useState("");
  const [estado,setEstado]=useState("P");
  const lista=choferes.filter(c=>c.fecha===fechaHoy);
  const guardar=()=>{if(!ficha)return;setChoferes(p=>[...p,{id:Date.now(),ficha,estado,hora:timeStr(),fecha:fechaHoy}]);setFicha("");};
  return <div style={{width:"100%",boxSizing:"border-box"}}>
    <ScreenHeader icon="🚛" title="CHOFERES DE DESPACHO" color={C.cajas}/>
    <div style={{padding:"20px",boxSizing:"border-box"}}>
    <BackBtn onBack={onBack}/>
    <div style={{display:"flex",gap:8,marginBottom:14}}>
      {[{v:"P",label:"P — PRESENTE",color:C.success},{v:"L",label:"L — LIBRE",color:C.danger}].map(e=>(
        <button key={e.v} onClick={()=>setEstado(e.v)} style={{flex:1,background:estado===e.v?e.color:"transparent",border:`2px solid ${e.color}`,borderRadius:10,padding:"12px",color:estado===e.v?"#000":e.color,fontSize:13,fontWeight:900,cursor:"pointer"}}>{e.label}</button>
      ))}
    </div>
    <div style={{background:C.card,border:`2px solid ${C.cajas}`,borderRadius:14,padding:"14px",textAlign:"center",marginBottom:14}}>
      <div style={{fontSize:10,color:C.muted,letterSpacing:3,marginBottom:8}}>FICHA DEL CHOFER</div>
      <div style={{fontSize:46,fontWeight:900,color:ficha?C.cajas:C.border,letterSpacing:6}}>{ficha||"—"}</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9,marginBottom:14}}>
      {["1","2","3","4","5","6","7","8","9","00","0","⌫"].map(k=>(
        <button key={k} onClick={()=>k==="⌫"?setFicha(p=>p.slice(0,-1)):ficha.length<6&&setFicha(p=>p+k)} style={{background:k==="⌫"?"rgba(239,68,68,0.15)":C.card,border:`1px solid ${k==="⌫"?"rgba(239,68,68,0.5)":C.border}`,borderRadius:11,padding:"16px 10px",color:k==="⌫"?C.danger:C.text,fontSize:22,fontWeight:700,cursor:"pointer"}}>{k}</button>
      ))}
    </div>
    <button onClick={guardar} style={{width:"100%",background:ficha?C.cajas:C.border,border:"none",borderRadius:12,padding:"17px",color:"#000",fontSize:15,fontWeight:900,letterSpacing:3,cursor:ficha?"pointer":"not-allowed",marginBottom:20}}>🚛 REGISTRAR CHOFER</button>
    {lista.length>0&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
      {[{label:"🟢 PRESENTES",est:"P",color:C.success},{label:"🔴 LIBRES",est:"L",color:C.danger}].map(col=>{
        const items=lista.filter(c=>c.estado===col.est);
        return <div key={col.est} style={{background:C.card,border:`1px solid ${col.color}`,borderRadius:12,padding:12}}>
          <div style={{fontSize:10,fontWeight:900,color:col.color,letterSpacing:1,marginBottom:10}}>{col.label}</div>
          {items.length===0?<div style={{fontSize:11,color:C.muted,textAlign:"center",padding:"8px 0"}}>—</div>
          :items.map(c=><div key={c.id} style={{marginBottom:6,padding:"6px 8px",background:C.surface,borderRadius:6}}><div style={{fontSize:14,fontWeight:900,color:col.color}}>#{c.ficha}</div><div style={{fontSize:9,color:C.muted}}>🕐 {c.hora}</div></div>)}
        </div>;
      })}
    </div>}
    </div>
  </div>;
}

/* ── LISTA DEL CHOFER (NUEVA) ────────────────────────────────── */
function ListaChoferScreen({onBack,choferes,fechaHoy,listasChofer,setListasChofer}){
  const [fichaInput,setFichaInput]=useState("");
  const [fichaSeleccionada,setFichaSeleccionada]=useState(null);
  const [showAdd,setShowAdd]=useState(false);
  const [pickProduct,setPickProduct]=useState(false);
  const [nombre,setNombre]=useState(null);
  const [cantidad,setCantidad]=useState("");

  const choferesHoy=choferes.filter(c=>c.fecha===fechaHoy);
  const seleccionarFicha=(f)=>{setFichaSeleccionada(f);setFichaInput(f);};
  const lista=fichaSeleccionada?listasChofer.find(l=>l.ficha===fichaSeleccionada&&l.fecha===fechaHoy):null;
  const items=lista?.items||[];
  const recibidos=items.filter(i=>i.recibido).length;
  const salidos=items.filter(i=>i.salio).length;
  const progreso=items.length>0?Math.round((salidos/items.length)*100):0;

  const addProduct=()=>{
    if(!nombre||!cantidad)return;
    const item={id:Date.now(),nombre,cantidad:parseInt(cantidad),recibido:false,salio:false};
    setListasChofer(p=>{
      const idx=p.findIndex(l=>l.ficha===fichaSeleccionada&&l.fecha===fechaHoy);
      if(idx>=0){const u=[...p];u[idx]={...u[idx],items:[...u[idx].items,item]};return u;}
      return [...p,{id:Date.now(),ficha:fichaSeleccionada,fecha:fechaHoy,items:[item]}];
    });
    setNombre(null);setCantidad("");setShowAdd(false);
  };

  const toggleItem=(itemId,field)=>{
    setListasChofer(p=>p.map(l=>{
      if(l.ficha!==fichaSeleccionada||l.fecha!==fechaHoy)return l;
      return {...l,items:l.items.map(it=>it.id===itemId?{...it,[field]:!it[field]}:it)};
    }));
  };

  const deleteItem=(itemId)=>{
    setListasChofer(p=>p.map(l=>{
      if(l.ficha!==fichaSeleccionada||l.fecha!==fechaHoy)return l;
      return {...l,items:l.items.filter(it=>it.id!==itemId)};
    }));
  };

  const doWhatsApp=()=>{
    const msg=items.map((it,i)=>`${i+1}. ${it.nombre} x${it.cantidad} — ${it.salio?"✅ SALIÓ":"⏳ PENDIENTE"}`).join("\n");
    window.open(`https://wa.me/?text=${encodeURIComponent(`🚛 *LISTA CHOFER #${fichaSeleccionada} — SPIKIN*\n📅 ${fechaHoy}\n\n${msg}\n\n✅ ${salidos}/${items.length} despachados`)}`,"_blank");
  };

  const choferInfo=fichaSeleccionada?choferesHoy.find(c=>c.ficha===fichaSeleccionada):null;

  return <div style={{width:"100%",boxSizing:"border-box"}}>
    <ScreenHeader icon="🚛" title="LISTA DEL CHOFER" color={C.cajas}/>
    <div style={{padding:"20px",boxSizing:"border-box"}}>
    {pickProduct&&<ProductModal title="AGREGAR A LISTA" accentColor={C.cajas} onSelect={n=>{setNombre(n);setPickProduct(false);}} onClose={()=>setPickProduct(false)}/>}
    <BackBtn onBack={onBack}/>

    {/* Ficha search */}
    <div style={{background:C.card,border:`2px solid ${C.cajas}`,borderRadius:14,padding:14,marginBottom:14}}>
      <div style={{fontSize:10,color:C.cajas,letterSpacing:2,marginBottom:10}}>🪪 BUSCAR POR FICHA</div>
      <div style={{display:"flex",gap:8,marginBottom:choferesHoy.length>0?12:0}}>
        <input value={fichaInput} onChange={e=>setFichaInput(e.target.value)} placeholder="Ej: 0042" style={{flex:1,background:C.surface,border:`1px solid ${C.border}`,borderRadius:9,padding:"11px 14px",color:C.text,fontSize:16,fontWeight:900,outline:"none"}}/>
        <button onClick={()=>seleccionarFicha(fichaInput)} disabled={!fichaInput} style={{background:fichaInput?C.cajas:C.border,border:"none",borderRadius:9,padding:"11px 16px",color:"#000",cursor:"pointer",fontSize:13,fontWeight:900}}>🔍</button>
      </div>
      {choferesHoy.length>0&&<>
        <div style={{fontSize:9,color:C.muted,letterSpacing:2,marginBottom:8}}>REGISTRADOS HOY:</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
          {choferesHoy.map(c=><button key={c.id} onClick={()=>seleccionarFicha(c.ficha)} style={{background:fichaSeleccionada===c.ficha?C.cajas:`${c.estado==="P"?C.success:C.danger}15`,border:`1px solid ${c.estado==="P"?C.success:C.danger}`,borderRadius:7,padding:"6px 12px",color:fichaSeleccionada===c.ficha?"#000":c.estado==="P"?C.success:C.danger,cursor:"pointer",fontSize:12,fontWeight:900}}>{c.estado==="P"?"🟢":"🔴"} #{c.ficha}</button>)}
        </div>
      </>}
    </div>

    {fichaSeleccionada&&<>
      {/* Chofer info banner */}
      {choferInfo&&<div style={{background:`${choferInfo.estado==="P"?C.success:C.danger}15`,border:`1px solid ${choferInfo.estado==="P"?C.success:C.danger}`,borderRadius:10,padding:"10px 14px",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:12,fontWeight:900,color:choferInfo.estado==="P"?C.success:C.danger}}>{choferInfo.estado==="P"?"🟢":"🔴"} CHOFER #{choferInfo.ficha}</span>
        <span style={{fontSize:10,color:C.muted}}>🕐 {choferInfo.hora}</span>
      </div>}

      {/* Progress */}
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:14,marginBottom:14}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div>
            <span style={{fontSize:11,fontWeight:900,color:C.text}}>PROGRESO DEL DESPACHO</span>
            <div style={{fontSize:9,color:C.muted,marginTop:2}}>📥 {recibidos} recibidos · 📤 {salidos} salidos de {items.length}</div>
          </div>
          <span style={{fontSize:16,fontWeight:900,color:progreso===100?C.success:C.cajas}}>{progreso}%</span>
        </div>
        <div style={{height:8,background:C.border,borderRadius:4,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${progreso}%`,background:progreso===100?C.success:C.cajas,borderRadius:4,transition:"width 0.3s"}}/>
        </div>
      </div>

      {/* Add product */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <span style={{fontSize:12,fontWeight:900,color:C.cajas,letterSpacing:2}}>PRODUCTOS</span>
        <button onClick={()=>setShowAdd(v=>!v)} style={{background:C.cajas,border:"none",borderRadius:9,padding:"8px 14px",color:"#000",cursor:"pointer",fontSize:12,fontWeight:900}}>+ AGREGAR</button>
      </div>

      {showAdd&&<div style={{background:C.card,border:`2px solid ${C.cajas}`,borderRadius:14,padding:14,marginBottom:12}}>
        <button onClick={()=>setPickProduct(true)} style={{width:"100%",background:"transparent",border:`1px solid ${C.cajas}`,borderRadius:9,padding:"12px",color:nombre?C.text:C.muted,cursor:"pointer",fontSize:12,fontWeight:700,marginBottom:10,textAlign:"left"}}>{nombre||"📋 ELEGIR PRODUCTO..."}</button>
        <Numpad value={cantidad} onChange={setCantidad} color={C.cajas}/>
        <button onClick={addProduct} style={{width:"100%",background:nombre&&cantidad?C.cajas:C.border,border:"none",borderRadius:9,padding:"13px",color:"#000",fontSize:13,fontWeight:900,cursor:"pointer"}}>➕ AGREGAR A LISTA</button>
      </div>}

      {items.length===0
        ?<div style={{textAlign:"center",padding:"36px 0",color:C.muted,fontSize:12,letterSpacing:2}}><div style={{fontSize:34,opacity:0.2,marginBottom:10}}>📋</div>LISTA VACÍA — AGREGA PRODUCTOS</div>
        :items.map((it,i)=>(
          <div key={it.id} style={{background:it.salio?"rgba(16,185,129,0.06)":i%2===0?C.card:C.surface,border:`1px solid ${it.salio?C.success:C.border}`,borderLeft:`3px solid ${it.salio?C.success:it.recibido?C.unidades:C.cajas}`,borderRadius:i===0&&items.length===1?"10px":i===0?"10px 10px 0 0":i===items.length-1?"0 0 10px 10px":0,padding:"12px 14px",marginBottom:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <div style={{flex:1}}>
                <div style={{fontSize:11,fontWeight:700,color:it.salio?C.success:C.text,textDecoration:it.salio?"line-through":"none",lineHeight:1.3}}>{it.nombre}</div>
                <div style={{fontSize:13,fontWeight:900,color:C.cajas,marginTop:2}}>x{it.cantidad}</div>
              </div>
              <button onClick={()=>deleteItem(it.id)} style={{background:"rgba(239,68,68,0.1)",border:`1px solid ${C.danger}`,borderRadius:6,padding:"5px 9px",color:C.danger,cursor:"pointer",fontSize:11}}>🗑️</button>
            </div>
            <div style={{display:"flex",gap:7}}>
              <button onClick={()=>toggleItem(it.id,"recibido")} style={{flex:1,background:it.recibido?"rgba(59,130,246,0.2)":"rgba(100,116,139,0.08)",border:`1px solid ${it.recibido?C.unidades:C.border}`,borderRadius:7,padding:"7px 4px",color:it.recibido?C.unidades:C.muted,cursor:"pointer",fontSize:10,fontWeight:900}}>{it.recibido?"✅ RECIBIDO":"📥 RECIBIR"}</button>
              <button onClick={()=>toggleItem(it.id,"salio")} style={{flex:1,background:it.salio?"rgba(16,185,129,0.2)":"rgba(100,116,139,0.08)",border:`1px solid ${it.salio?C.success:C.border}`,borderRadius:7,padding:"7px 4px",color:it.salio?C.success:C.muted,cursor:"pointer",fontSize:10,fontWeight:900}}>{it.salio?"✅ SALIÓ ✓":"📤 MARCAR SALIDA"}</button>
            </div>
          </div>
        ))
      }

      {items.length>0&&<div style={{display:"flex",gap:8,marginTop:14}}>
        <button onClick={doWhatsApp} style={{flex:2,background:C.whatsapp,border:"none",borderRadius:12,padding:"14px",color:"#fff",fontSize:13,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>💬 WHATSAPP</button>
        <button onClick={()=>doPrint(`LISTA CHOFER #${fichaSeleccionada}`,fechaHoy,items,[{label:"PRODUCTO",key:"nombre"},{label:"CANTIDAD",key:"cantidad"},{label:"RECIBIDO",key:"recibido"},{label:"SALIÓ",key:"salio"}])} style={{flex:1,background:C.surface,border:`2px solid ${C.border}`,borderRadius:12,padding:"14px",color:C.text,fontSize:14,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>🖨️</button>
      </div>}
    </>}
    </div>
  </div>;
}

/* ── REPORTES (HUB NUEVA) ────────────────────────────────────── */
function ReportesScreen({onBack,onNavigate,registros,sobrantes,vueltas,listasChofer,choferes,fechaHoy}){
  const regHoy=mergeByProduct(registros.filter(r=>r.fecha===fechaHoy));
  const sobHoy=sobrantes.filter(s=>s.fecha===fechaHoy);
  const vltHoy=vueltas.filter(v=>v.fecha===fechaHoy);
  const choferesHoy=choferes.filter(c=>c.fecha===fechaHoy);
  const sinDespachar=regHoy.filter(r=>!r.despachado).length;
  const sinRecibir=regHoy.filter(r=>!r.recibido).length;
  return <div style={{width:"100%",boxSizing:"border-box"}}>
    <ScreenHeader icon="📊" title="REPORTES" color={C.reportes}/>
    <div style={{padding:"20px",boxSizing:"border-box"}}>
    <BackBtn onBack={onBack}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:18}}>
      {[{l:"DESPACHO",v:regHoy.length,c:C.cajas},{l:"SOBRANTES",v:sobHoy.length,c:C.sobrantes},{l:"VUELTAS",v:vltHoy.length,c:C.vueltas}].map(s=><div key={s.l} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"12px 6px",textAlign:"center"}}><div style={{fontSize:22,fontWeight:900,color:s.c}}>{s.v}</div><div style={{fontSize:8,color:C.muted,letterSpacing:1,marginTop:2}}>{s.l}</div></div>)}
    </div>
    {sinDespachar>0&&<div style={{background:"rgba(245,158,11,0.1)",border:`1px solid ${C.cajas}`,borderRadius:10,padding:"10px 14px",marginBottom:14,fontSize:11,color:C.cajas,fontWeight:700}}>⚠️ {sinDespachar} producto(s) sin despachar · {sinRecibir} sin recibir</div>}
    {[
      {icon:"📋",label:"REGISTRO DEL DÍA",sub:`${regHoy.length} productos · ${sinDespachar} pendientes`,screen:"tabla",color:C.unidades},
      {icon:"↩️",label:"DE VUELTAS",sub:`${vltHoy.length} reportes hoy`,screen:"vueltas",color:C.vueltas},
      {icon:"📦",label:"SOBRANTES",sub:`${sobHoy.length} productos sobrantes`,screen:"sobrantes",color:C.sobrantes},
      {icon:"🚛",label:"LISTA POR CHOFER",sub:`${choferesHoy.length} chofer(es) registrados`,screen:"lista-chofer",color:C.cajas},
    ].map(b=>(
      <button key={b.screen} onClick={()=>onNavigate(b.screen,"reportes")} style={{width:"100%",background:`${b.color}08`,border:`1px solid ${b.color}`,borderRadius:12,padding:"16px 18px",cursor:"pointer",display:"flex",alignItems:"center",gap:16,marginBottom:10,textAlign:"left"}}>
        <span style={{fontSize:26}}>{b.icon}</span>
        <div>
          <div style={{fontSize:12,fontWeight:900,color:b.color,letterSpacing:2}}>{b.label}</div>
          <div style={{fontSize:10,color:C.muted,marginTop:3}}>{b.sub}</div>
        </div>
      </button>
    ))}
    </div>
  </div>;
}

/* ── CIERRE ──────────────────────────────────────────────────── */
function CierreScreen({onBack,registros,sobrantes,vueltas,fechaHoy}){
  const regHoy=mergeByProduct(registros.filter(r=>r.fecha===fechaHoy));
  const sobHoy=sobrantes.filter(s=>s.fecha===fechaHoy);
  const vltHoy=vueltas.filter(v=>v.fecha===fechaHoy);
  const doWhatsApp=()=>{
    const reg=regHoy.map((r,i)=>`${i+1}. ${r.nombre} — 📦${r.cajas??"—"} 🔢${r.unidades??"—"}`).join("\n");
    const sob=sobHoy.map((s,i)=>`${i+1}. ${s.nombre} x${s.cantidad}`).join("\n");
    const vlt=vltHoy.map((v,i)=>[`${i+1}. ${v.nombre}`,v.chofer?`   👤 ${v.chofer}`:"",v.observacion?`   📝 ${v.observacion}`:""].filter(Boolean).join("\n")).join("\n");
    window.open(`https://wa.me/?text=${encodeURIComponent(`🧊 *CIERRE DEL DÍA — SPIKIN*\n📅 ${fechaHoy}\n\n📦 *DESPACHO (${regHoy.length})*\n${reg||"Sin registros"}\n\n📦 *SOBRANTES (${sobHoy.length})*\n${sob||"Sin sobrantes"}\n\n↩️ *DE VUELTAS (${vltHoy.length})*\n${vlt||"Sin vueltas"}`)}`,"_blank");
  };
  const Sec=({icon,title,color,items,renderItem,emptyMsg})=><div style={{marginBottom:18}}>
    <div style={{background:color,borderRadius:"10px 10px 0 0",padding:"10px 16px",fontWeight:900,fontSize:12,letterSpacing:2,color:"#000",display:"flex",alignItems:"center",gap:8}}>{icon} {title} ({items.length})</div>
    {items.length===0?<div style={{background:C.card,border:`1px solid ${C.border}`,borderTop:"none",borderRadius:"0 0 10px 10px",padding:"14px",textAlign:"center",color:C.muted,fontSize:12}}>{emptyMsg}</div>
    :items.map((item,i)=><div key={item.id||i} style={{background:i%2===0?C.card:C.surface,border:`1px solid ${C.border}`,borderTop:"none",borderRadius:i===items.length-1?"0 0 10px 10px":0,padding:"10px 16px",borderLeft:`3px solid ${color}`}}>{renderItem(item)}</div>)}
  </div>;
  return <div style={{width:"100%",boxSizing:"border-box"}}>
    <ScreenHeader icon="📊" title="CIERRE DEL DÍA" color={C.success}/>
    <div style={{padding:"20px",boxSizing:"border-box"}}>
    <BackBtn onBack={onBack}/>
    <div style={{fontSize:12,fontWeight:900,color:C.muted,letterSpacing:3,marginBottom:16,textAlign:"center"}}>📅 {fechaHoy}</div>
    <Sec icon="📦" title="REGISTRO DEL DÍA" color={C.cajas} items={regHoy} emptyMsg="Sin despacho hoy"
      renderItem={r=><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:11,fontWeight:700,flex:1}}>{r.nombre}</span><div style={{display:"flex",gap:10}}>{r.cajas!=null&&<span style={{fontSize:13,fontWeight:900,color:C.cajas}}>📦{r.cajas}</span>}{r.unidades!=null&&<span style={{fontSize:13,fontWeight:900,color:C.unidades}}>🔢{r.unidades}</span>}</div></div>}/>
    <Sec icon="📦" title="SOBRANTES" color={C.sobrantes} items={sobHoy} emptyMsg="Sin sobrantes hoy"
      renderItem={s=><div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:11,fontWeight:700}}>{s.nombre}</span><span style={{fontSize:13,fontWeight:900,color:C.sobrantes}}>x{s.cantidad}</span></div>}/>
    <Sec icon="↩️" title="DE VUELTAS" color={C.vueltas} items={vltHoy} emptyMsg="Sin vueltas hoy"
      renderItem={v=><div><div style={{fontSize:11,fontWeight:700,marginBottom:2}}>{v.nombre}</div>{(v.chofer||v.ficha)&&<div style={{fontSize:10,color:C.muted}}>👤 {v.chofer} {v.ficha&&`| 🪪 ${v.ficha}`}</div>}{v.observacion&&<div style={{fontSize:10,color:C.muted,fontStyle:"italic"}}>📝 {v.observacion}</div>}</div>}/>
    <div style={{display:"flex",gap:8}}>
      <button onClick={doWhatsApp} style={{flex:2,background:C.whatsapp,border:"none",borderRadius:12,padding:"15px",color:"#fff",fontSize:14,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>💬 WHATSAPP</button>
      <button onClick={()=>{const rows=[...regHoy.map(r=>({sec:"DESPACHO",nombre:r.nombre,cajas:r.cajas??"—",unidades:r.unidades??"—",obs:"",hora:r.hora??""}))]  ;doPrint("CIERRE DEL DÍA",fechaHoy,rows,[{label:"SECCIÓN",key:"sec"},{label:"PRODUCTO",key:"nombre"},{label:"CAJAS",key:"cajas"},{label:"UNID.",key:"unidades"},{label:"HORA",key:"hora"}]);}} style={{flex:1,background:C.surface,border:`2px solid ${C.border}`,borderRadius:12,padding:"15px",color:C.text,fontSize:14,fontWeight:900,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>🖨️</button>
    </div>
    </div>
  </div>;
}

/* ── HOME ────────────────────────────────────────────────────── */
function HomeScreen({onNavigate,registros,fechaHoy}){
  const hoy=registros.filter(r=>r.fecha===fechaHoy);
  return <div style={{width:"100%",padding:"20px",boxSizing:"border-box"}}>
    <div style={{textAlign:"center",marginBottom:16,fontSize:11,color:C.muted,letterSpacing:3}}>📅 {fechaHoy}</div>
    <div style={{display:"flex",gap:8,marginBottom:18}}>
      {[{l:"REGISTROS",v:hoy.length,c:C.text},{l:"CAJAS",v:hoy.reduce((a,r)=>a+(r.cajas||0),0),c:C.cajas},{l:"UNIDADES",v:hoy.reduce((a,r)=>a+(r.unidades||0),0),c:C.unidades}].map(s=><div key={s.l} style={{flex:1,background:C.card,border:`1px solid ${C.border}`,borderRadius:11,padding:"13px 6px",textAlign:"center"}}><div style={{fontSize:24,fontWeight:900,color:s.c}}>{s.v}</div><div style={{fontSize:9,color:C.muted,letterSpacing:2,marginTop:2}}>{s.l}</div></div>)}
    </div>
    {[{label:"CAJAS",icon:"📦",color:C.cajas,sub:"Escanear código QR / barras",screen:"cajas"},{label:"UNIDADES",icon:"🔢",color:C.unidades,sub:"Digitar cantidad manualmente",screen:"unidades"}].map(b=>(
      <button key={b.label} onClick={()=>onNavigate(b.screen)} style={{width:"100%",background:"transparent",border:`2px solid ${b.color}`,borderRadius:16,padding:"22px 22px",cursor:"pointer",display:"flex",alignItems:"center",gap:18,marginBottom:10,transition:"background 0.2s"}} onMouseEnter={e=>e.currentTarget.style.background=`${b.color}15`} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
        <span style={{fontSize:40}}>{b.icon}</span>
        <div style={{textAlign:"left"}}><div style={{fontSize:26,fontWeight:900,color:b.color,letterSpacing:4}}>{b.label}</div><div style={{fontSize:11,color:C.muted,marginTop:4}}>{b.sub}</div></div>
      </button>
    ))}
    <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:4}}>
      {[
        {label:"📊  REPORTES →",screen:"reportes",bg:`${C.reportes}08`,border:C.reportes,color:C.reportes},
        {label:"📦  SOBRANTES →",screen:"sobrantes",bg:"rgba(249,115,22,0.08)",border:C.sobrantes,color:C.sobrantes},
        {label:"↩️  DE VUELTAS →",screen:"vueltas",bg:"rgba(168,85,247,0.08)",border:C.vueltas,color:C.vueltas},
        {label:"🚛  CHOFERES DE DESPACHO →",screen:"choferes",bg:"rgba(245,158,11,0.08)",border:C.cajas,color:C.cajas},
        {label:"📊  CIERRE DEL DÍA →",screen:"cierre",bg:"rgba(16,185,129,0.08)",border:C.success,color:C.success},
      ].map(b=><button key={b.screen} onClick={()=>onNavigate(b.screen)} style={{width:"100%",background:b.bg,border:`1px solid ${b.border}`,borderRadius:11,padding:"14px",color:b.color,cursor:"pointer",fontSize:12,letterSpacing:3,fontWeight:700}}>{b.label}</button>)}
    </div>
  </div>;
}

/* ── MAIN APP ────────────────────────────────────────────────── */
export default function App(){
  const [screen,setScreen]=useState("home");
  const [backTo,setBackTo]=useState("home");
  const [registros,setRegistros]=useState([]);
  const [sobrantes,setSobrantes]=useState([]);
  const [vueltas,setVueltas]=useState([]);
  const [choferes,setChoferes]=useState([]);
  const [listasChofer,setListasChofer]=useState([]);
  const [fechaHoy]=useState(todayStr());
  const [toast,setToast]=useState(null);

  const navigate=(to,back="home")=>{setScreen(to);setBackTo(back);};
  const goBack=()=>setScreen(backTo);
  const showToast=(msg,color)=>{setToast({msg,color});setTimeout(()=>setToast(null),2200);};

  const choferesHoy=choferes.filter(c=>c.fecha===fechaHoy);
  const presentes=choferesHoy.filter(c=>c.estado==="P");
  const libres=choferesHoy.filter(c=>c.estado==="L");

  return <div style={{fontFamily:"'Courier New',monospace",background:C.bg,minHeight:"100vh",color:C.text,display:"flex",flexDirection:"column",alignItems:"center",maxWidth:420,margin:"0 auto"}}>
    {/* HEADER */}
    <div style={{width:"100%",background:C.surface,borderBottom:`2px solid ${C.border}`,padding:"12px 20px",boxSizing:"border-box",position:"sticky",top:0,zIndex:50}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:choferesHoy.length>0?10:0}}>
        <div><div style={{fontSize:19,fontWeight:900,letterSpacing:2}}>SPIKIN<span style={{color:C.cajas}}>SCAN</span></div><div style={{fontSize:9,color:C.muted,letterSpacing:4}}>SISTEMA DE SPIKIN</div></div>
        <div style={{background:C.cajas,color:"#000",fontSize:9,fontWeight:900,padding:"3px 9px",borderRadius:4,letterSpacing:1}}>v5.0</div>
      </div>
      {choferesHoy.length>0&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
        {[{label:"🟢 PRESENTES",items:presentes,color:C.success},{label:"🔴 LIBRES",items:libres,color:C.danger}].map(col=>(
          <div key={col.label} style={{background:C.card,borderRadius:7,padding:"7px 10px",border:`1px solid ${col.color}44`}}>
            <div style={{fontSize:9,color:col.color,fontWeight:900,letterSpacing:1,marginBottom:4}}>{col.label}</div>
            {col.items.length===0?<div style={{fontSize:10,color:C.muted}}>—</div>:col.items.map(c=><div key={c.id} style={{fontSize:11,fontWeight:700,color:C.text}}>#{c.ficha} <span style={{fontSize:9,color:C.muted}}>· {c.hora}</span></div>)}
          </div>
        ))}
      </div>}
    </div>

    {/* TOAST */}
    {toast&&<div style={{position:"fixed",top:76,left:"50%",transform:"translateX(-50%)",background:toast.color,color:"#000",padding:"10px 24px",borderRadius:9,fontSize:13,fontWeight:900,zIndex:999,letterSpacing:1,whiteSpace:"nowrap",boxShadow:"0 4px 24px rgba(0,0,0,0.5)"}}>{toast.msg}</div>}

    {screen==="home"         &&<HomeScreen onNavigate={navigate} registros={registros} fechaHoy={fechaHoy}/>}
    {screen==="cajas"        &&<CajasScreen onBack={goBack} onGoToUnidades={()=>navigate("unidades",backTo)} onSave={d=>{setRegistros(p=>[{id:Date.now(),...d,unidades:null,fecha:fechaHoy,compartido:false,recibido:false,despachado:false},...p]);showToast("📦 Caja registrada",C.cajas);navigate("home");}}/>}
    {screen==="unidades"     &&<UnidadesScreen onBack={goBack} onGoToCajas={()=>navigate("cajas",backTo)} onSave={d=>{setRegistros(p=>[{id:Date.now(),cajas:null,...d,fecha:fechaHoy,compartido:false,recibido:false,despachado:false},...p]);showToast("🔢 Unidad registrada",C.unidades);navigate("home");}}/>}
    {screen==="tabla"        &&<TablaScreen onBack={goBack} registros={registros} setRegistros={setRegistros} fechaHoy={fechaHoy}/>}
    {screen==="sobrantes"    &&<SobrantesScreen onBack={goBack} sobrantes={sobrantes} setSobrantes={setSobrantes} fechaHoy={fechaHoy}/>}
    {screen==="vueltas"      &&<VueltasScreen onBack={goBack} vueltas={vueltas} setVueltas={setVueltas} fechaHoy={fechaHoy} choferes={choferes}/>}
    {screen==="choferes"     &&<ChoferesScreen onBack={goBack} choferes={choferes} setChoferes={setChoferes} fechaHoy={fechaHoy}/>}
    {screen==="lista-chofer" &&<ListaChoferScreen onBack={goBack} choferes={choferes} fechaHoy={fechaHoy} listasChofer={listasChofer} setListasChofer={setListasChofer}/>}
    {screen==="reportes"     &&<ReportesScreen onBack={goBack} onNavigate={navigate} registros={registros} sobrantes={sobrantes} vueltas={vueltas} listasChofer={listasChofer} choferes={choferes} fechaHoy={fechaHoy}/>}
    {screen==="cierre"       &&<CierreScreen onBack={goBack} registros={registros} sobrantes={sobrantes} vueltas={vueltas} fechaHoy={fechaHoy}/>}
  </div>;
}
