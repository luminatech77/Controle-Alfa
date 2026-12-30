const STORAGE_KEY = "portfolio_demandas_v1";
const $ = (id) => document.getElementById(id);
const dialog = $("demandDialog");
const form = $("demandForm");
let demands = loadDemands();

function todayISO(){ const d = new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); }

function loadDemands(){
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch(error) {
    console.warn("Não foi possível ler os dados salvos.", error);
  }

  const today = new Date();
  const plus = (n) => {
    const d = new Date(today);
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0,10);
  };

  const examples = [
    {
      id: 1,
      title: "Atualizar cadastro de fornecedor",
      description: "Revisar informações cadastrais e atualizar os documentos dos fornecedores.",
      requester: "Equipe administrativa",
      owner: "Ana Souza",
      sector: "Administrativo",
      deadline: plus(3),
      priority: "Média",
      status: "Em andamento"
    },
    {
      id: 2,
      title: "Conferir documentação recebida",
      description: "Verificar documentos recebidos e identificar possíveis pendências.",
      requester: "Coordenação financeira",
      owner: "Bruno Lima",
      sector: "Financeiro",
      deadline: plus(-2),
      priority: "Alta",
      status: "Pendente"
    },
    {
      id: 3,
      title: "Preparar relatório mensal",
      description: "Consolidar informações e preparar relatório mensal de atividades.",
      requester: "Gerência",
      owner: "Carla Mendes",
      sector: "Administrativo",
      deadline: plus(2),
      priority: "Média",
      status: "Concluída"
    },
    {
      id: 4,
      title: "Automatizar controle de solicitações",
      description: "Organizar o fluxo de solicitações e reduzir tarefas manuais.",
      requester: "Equipe de tecnologia",
      owner: "Diego Alves",
      sector: "Tecnologia",
      deadline: plus(5),
      priority: "Alta",
      status: "Em andamento"
    },
    {
      id: 5,
      title: "Atualizar planilha de pagamentos",
      description: "Conferir lançamentos e atualizar os registros de pagamentos.",
      requester: "Setor financeiro",
      owner: "Mariana Costa",
      sector: "Financeiro",
      deadline: plus(1),
      priority: "Baixa",
      status: "Pendente"
    }
  ];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(examples));
  } catch(error) {
    console.warn("Não foi possível salvar os dados iniciais.", error);
  }

  return examples;
}

function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(demands)); }
function isLate(d){ return d.status !== "Concluída" && d.deadline < todayISO(); }
function formatDate(value){ if(!value) return "—"; return new Date(value+"T12:00:00").toLocaleDateString("pt-BR"); }
function escapeHTML(value){ return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch])); }
function statusClass(status){ return status==="Pendente"?"status-pendente":status==="Em andamento"?"status-andamento":"status-concluida"; }
function priorityClass(priority){ return "priority-"+priority.toLowerCase(); }


function updateChart() {
  const pendingDemands = demands.filter(
    d => d.status === "Pendente"
  );

  const pending = pendingDemands.length;
  const progress = demands.filter(d => d.status === "Em andamento").length;
  const done = demands.filter(d => d.status === "Concluída").length;
  const total = demands.length;

  $("chartTotal").textContent = total;
  $("chartPending").textContent = pending;
  $("chartProgress").textContent = progress;
  $("chartDone").textContent = done;

  // ATUALIZAR DISTRIBUIÇÃO POR SETOR E RESPONSÁVEL
  function updateSummary(elementId, field) {
    const counts = {};

    pendingDemands.forEach(d => {
      const name = (d[field] || "").trim() || "Não informado";
      counts[name] = (counts[name] || 0) + 1;
    });

    const items = Object.entries(counts)
      .sort((a, b) => b[1] - a[1]);

    const container = $(elementId);

    if (items.length === 0) {
      container.innerHTML =
        '<p class="distribution-empty">Nenhuma pendência registrada.</p>';
      return;
    }

    container.innerHTML = items.map(([name, count]) => `
      <div class="distribution-item">
        <span>${escapeHTML(name)}</span>
        <strong>${count}</strong>
      </div>
    `).join("");
  }

  updateSummary("sectorSummary", "sector");
  updateSummary("ownerSummary", "owner");

  // ATUALIZAR GRÁFICO
  if (total === 0) {
    $("donutChart").style.background = "#e8edef";
    return;
  }

  const pendingPct = pending / total * 100;
  const progressPct = progress / total * 100;

  $("donutChart").style.background =
    `conic-gradient(
      #D95B5B 0% ${pendingPct}%,
      #E5AD45 ${pendingPct}% ${pendingPct + progressPct}%,
      #42a77b ${pendingPct + progressPct}% 100%
    )`;
}

function render(){
  $("totalCount").textContent = demands.length;
  $("pendingCount").textContent = demands.filter(d=>d.status==="Pendente").length;
  $("progressCount").textContent = demands.filter(d=>d.status==="Em andamento").length;
  $("completedCount").textContent = demands.filter(d=>d.status==="Concluída").length;
  $("lateCount").textContent = demands.filter(isLate).length;

  updateChart();

  const query = $("searchInput").value.trim().toLowerCase();
const filter = $("statusFilter").value;

const filtered = demands.filter(d => (filter==="Todas" || d.status===filter) &&
  [d.title,d.owner,d.requester].join(" ").toLowerCase().includes(query));
  $("demandsTable").innerHTML = filtered.map(d => `
    <tr>
      <td>
  <span class="demand-name">${escapeHTML(d.title)}</span>
  <span class="subtext">Solicitante: ${escapeHTML(d.requester || "Não informado")}</span>
  <div class="demand-description-box">
  <span class="description-label">DESCRIÇÃO</span>
  ${escapeHTML(d.description || "Sem descrição")}
</div>
</td>
      <td>${escapeHTML(d.owner)}</td>
      <td class="${isLate(d)?"late":""}">${formatDate(d.deadline)}${isLate(d)?'<span class="subtext late">Prazo vencido</span>':""}</td>
      <td><span class="pill ${priorityClass(d.priority)}">${escapeHTML(d.priority)}</span></td>
      <td><span class="pill ${statusClass(d.status)}">${escapeHTML(d.status)}</span></td>
      <td><div class="actions"><button class="icon-btn" data-edit="${d.id}" aria-label="Editar demanda">Editar</button><button class="icon-btn" data-delete="${d.id}" aria-label="Excluir demanda">Excluir</button></div></td>
    </tr>`).join("");
  $("emptyState").hidden = filtered.length !== 0;
  $("resultCount").textContent = `${filtered.length} ${filtered.length===1?"demanda":"demandas"}`;
}
function openNew(){
  form.reset(); $("demandId").value=""; $("dialogTitle").textContent="Cadastrar demanda";
  $("deadline").value=todayISO(); $("priority").value="Média"; $("status").value="Pendente";
  dialog.showModal(); $("title").focus();
}
function openEdit(id){
  const d = demands.find(item=>item.id===id); if(!d) return;
  $("demandId").value=d.id; $("description").value = d.description || ""; $("title").value=d.title; $("requester").value=d.requester;
  $("owner").value=d.owner;
$("sector").value=d.sector || "";
$("deadline").value=d.deadline; $("priority").value=d.priority; $("status").value=d.status;
  $("dialogTitle").textContent="Editar demanda"; dialog.showModal(); $("title").focus();
}
$("newDemandBtn").addEventListener("click",openNew);
$("closeDialog").addEventListener("click",()=>dialog.close());
$("cancelBtn").addEventListener("click",()=>dialog.close());
$("searchInput").addEventListener("input",render);
$("statusFilter").addEventListener("change",render);
form.addEventListener("submit",event=>{
  event.preventDefault();
  if(!form.reportValidity()) return;
  const id = $("demandId").value;
  const item = {
  id: id ? Number(id) : Date.now(),
  title: $("title").value.trim(),
  description: $("description").value.trim(),
  requester: $("requester").value.trim(),
  owner: $("owner").value.trim(),
  sector: $("sector").value.trim(),
  deadline: $("deadline").value,
  priority: $("priority").value,
  status: $("status").value
};
if(!item.title || !item.owner || !item.sector || !item.deadline) return;
  if(id){ demands=demands.map(d=>d.id===item.id?item:d); showToast("Demanda atualizada."); }
  else { demands.unshift(item); showToast("Demanda cadastrada."); }
  save(); render(); dialog.close();
});
$("demandsTable").addEventListener("click",event=>{
  const editButton=event.target.closest("[data-edit]");
  const deleteButton=event.target.closest("[data-delete]");
  if(editButton) openEdit(Number(editButton.dataset.edit));
  if(deleteButton){
    const id=Number(deleteButton.dataset.delete);
    const item=demands.find(d=>d.id===id);
    if(item && confirm(`Deseja excluir a demanda "${item.title}"?`)){
      demands=demands.filter(d=>d.id!==id); save(); render(); showToast("Demanda excluída.");
    }
  }
});
let toastTimer;
function showToast(message){ const toast=$("toast"); toast.textContent=message; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove("show"),2400); }
render();
