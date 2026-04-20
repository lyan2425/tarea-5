function grafico1(){
let d=[v1.value,v2.value,v3.value,v4.value,v5.value];
new Chart(c1,{type:'bar',data:{labels:['JS','Python','Java','C#','PHP'],datasets:[{data:d}]}})
}

function grafico2(){
fetch('/datos').then(r=>r.json()).then(x=>{
new Chart(c2,{type:'line',data:{labels:x.dias,datasets:[{data:x.valores}]}})
})
}

async function buscarDNI(){
let res=await fetch(`/dni/${dni.value}`);
let d=await res.json();
rdni.innerText=d.nombre||"No encontrado";
}

async function buscarRUC(){
let res=await fetch(`/ruc/${ruc.value}`);
let d=await res.json();
rruc.innerText=d.razon||"No encontrado";
}
