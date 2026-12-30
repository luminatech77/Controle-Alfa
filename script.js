@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap');
:root{--teal:#17616a;--teal-dark:#124c54;--ink:#203238;--muted:#718187;--line:#e5ecee;--bg:#f5f8f8;--white:#fff;--shadow:0 12px 34px rgba(31,66,72,.07)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:'DM Sans',Arial,sans-serif}.topbar{height:76px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 max(calc((100% - 1160px)/2),28px)}.brand{display:flex;align-items:center;gap:11px}.brand-mark{width:39px;height:39px;border-radius:12px;background:var(--teal);color:white;display:grid;place-items:center;font:800 21px Manrope}.brand strong{display:block;font:800 17px Manrope;letter-spacing:-.4px}.brand span{display:block;font-size:9px;letter-spacing:1.3px;color:#819196;margin-top:2px}.top-note{font-size:12px;color:var(--muted);display:flex;align-items:center;gap:8px}.live-dot{width:7px;height:7px;border-radius:50%;background:#39a77c}.container{max-width:1160px;margin:0 auto;padding:45px 28px 24px}.welcome{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-bottom:30px}.eyebrow{font-size:10px;letter-spacing:1.7px;color:var(--teal);font-weight:700;margin:0 0 9px}.welcome h1{font:800 clamp(26px,4vw,35px) Manrope;margin:0;letter-spacing:-1.2px}.subtitle{margin:9px 0 0;color:var(--muted);font-size:14px}.primary-btn,.secondary-btn{border:0;border-radius:9px;padding:12px 17px;font:600 13px 'DM Sans';cursor:pointer;transition:.2s}.primary-btn{background:var(--teal);color:white;box-shadow:0 5px 13px #17616a2b}.primary-btn:hover{background:var(--teal-dark);transform:translateY(-1px)}

.stats{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:15px;
  margin-bottom:26px;
}

.stat-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 13px;
  padding: 19px 20px;
  box-shadow: 0 3px 12px #20323805;
}

.stat-card span {
  display: block;
  color: #687a80;
  font-size: 12px;
  font-weight: 700;
}

.stat-card strong {
  display: block;
  font: 800 29px Manrope;
  margin: 7px 0 2px;
}

/* CORES DOS INDICADORES */
.stat-card:nth-child(2) span,
.stat-card:nth-child(2) strong {
  color: #D95B5B;
}

.stat-card:nth-child(3) span,
.stat-card:nth-child(3) strong {
  color: #E5AD45;
}

.stat-card:nth-child(4) span,
.stat-card:nth-child(4) strong {
  color: #42a77b;
}

.stat-card:nth-child(5) span,
.stat-card:nth-child(5) strong {
  color: #8B72B5;
}


/* PAINEL DE DEMANDAS */
.panel {
  background: white;
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
  overflow: hidden;
}

.panel-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 23px 23px 19px;
}

.panel-heading h2 {
  font: 700 17px Manrope;
  margin: 0;
}

.panel-heading p {
  font-size: 12px;
  color: var(--muted);
  margin: 5px 0 0;
}

.filters {
  display: flex;
  gap: 9px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 7px;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 0 10px;
  color: #809096;
}

.search-box input {
  border: 0 !important;
  padding: 10px 0 !important;
  width: 175px;
  outline: 0 !important;
}

.filters select,
input {
  font: 12px 'DM Sans';
  color: var(--ink);
}

.filters select {
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 0 10px;
  background: white;
}

/* TABELA */
.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  white-space: nowrap;
}

thead {
  background: #f8fafb;
}

th {
  text-align: left;
  font-size: 9px;
  letter-spacing: .8px;
  color: #829196;
  font-weight: 700;
  padding: 12px 17px;
  border-top: 1px solid #edf1f2;
  border-bottom: 1px solid #edf1f2;
}

td {
  padding: 15px 17px;
  border-bottom: 1px solid #eff3f4;
  font-size: 12px;
}

tbody tr:hover {
  background: #fbfdfd;
}

.demand-name {
  font-weight: 600;
  color: #2b4147;
}

.subtext {
  display: block;
  color: #97a3a7;
  font-size: 10px;
  margin-top: 4px;
}

.pill {
  display: inline-block;
  border-radius: 20px;
  padding: 5px 9px;
  font-size: 10px;
  font-weight: 600;
}

.status-pendente {
  background: #fff4dc;
  color: #946b16;
}

.status-andamento {
  background: #e8f1fa;
  color: #3c6f9b;
}

.status-concluida {
  background: #e5f4ed;
  color: #32805b;
}

.priority-alta {
  color: #b84e4e;
  background: #faeaea;
}

.priority-media {
  color: #936e20;
  background: #fbf4df;
}

.priority-baixa {
  color: #52816a;
  background: #eaf4ee;
}

.late {
  color: #b84e4e;
  font-weight: 600;
}

.actions {
  display: flex;
  gap: 6px;
}

.icon-btn {
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 7px;
  padding: 6px 8px;
  cursor: pointer;
  color: #63777d;
  font-size: 11px;
}

.icon-btn:hover {
  border-color: #a9c5c8;
  color: var(--teal);
}

.empty-state {
  text-align: center;
  padding: 45px 20px;
  color: var(--muted);
}

.empty-icon {
  font-size: 28px;
  color: #9aabad;
  margin-bottom: 8px;
}

.empty-state strong {
  display: block;
  color: var(--ink);
  font-size: 13px;
}

.empty-state p {
  font-size: 11px;
}

.panel-footer {
  padding: 13px 20px;
  display: flex;
  justify-content: space-between;
  color: #96a2a6;
  font-size: 10px;
}


form label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: #50656b;
  margin: 13px 0 6px;
}

form input,
form select,
form textarea {
  width: 100%;
  border: 1px solid #dfe7e9;
  border-radius: 8px;
  padding: 11px 12px;
  background: #fff;
  outline: none;
  font: 12px 'DM Sans';
  color: var(--ink);
  box-sizing: border-box;
}

form textarea {
  min-height: 110px;
  resize: vertical;
  display: block;
}

form input:focus,
form select:focus,
form textarea:focus {
  border-color: #6b9ca2;
  box-shadow: 0 0 0 3px #17616a13;
}

  width: 100%;
  border: 1px solid #dfe7e9;
  border-radius: 8px;
  padding: 11px 12px;
  background: #fff;
  outline: none;
  font: 12px 'DM Sans';
  color: var(--ink);
}

form textarea {
  min-height: 110px;
  resize: vertical;
  display: block;
}
form input:focus,
form select:focus,
form textarea:focus {
  border-color: #6b9ca2;
  box-shadow: 0 0 0 3px #17616a13;
}

.form-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:0 13px;

}.form-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:23px}.form-hint{font-size:10px;color:#9aa6a9;margin:12px 0 0}.toast{position:fixed;bottom:25px;left:50%;transform:translate(-50%,20px);background:#203b40;color:#fff;padding:11px 17px;border-radius:8px;font-size:12px;opacity:0;pointer-events:none;transition:.25s}.toast.show{opacity:1;transform:translate(-50%,0)}
@media(max-width:760px){.topbar{padding:0 18px}.container{padding:30px 16px}.welcome{align-items:flex-start;flex-direction:column}.stats{grid-template-columns:repeat(2,1fr)}.panel-heading{align-items:flex-start;flex-direction:column}.filters{width:100%;flex-wrap:wrap}.search-box{flex:1}.search-box input{width:100%}.filters select{min-height:37px}.panel-footer{gap:10px;flex-wrap:wrap}} 
@media(max-width:430px){
  .stats{gap:9px}
  .stat-card{padding:14px}
  .stat-card strong{font-size:24px}
  .form-grid{grid-template-columns:1fr}

  .top-note{
    font-size:10px;
    gap:5px;
  }

  .brand strong{
    font-size:15px;
  }

  .brand span{
    font-size:8px;
    letter-spacing:1px;
  }
}
.demand-description-box {
  display: block;
  width: 100%;
  max-width: 320px;
  margin-top: 9px;
  padding: 10px 12px;
  background: #f3f6f7;
  border: 1px solid #e5ebed;
  border-radius: 8px;
  color: #62747a;
  font-size: 11px;
  line-height: 1.5;
  font-weight: 400;
  white-space: normal;
  overflow-wrap: break-word;
}

.description-label {
  display: block;
  margin-bottom: 5px;
  color: #849196;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
/* LAYOUT DO GRÁFICO E DISTRIBUIÇÃO */
.chart-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 26px;
  align-items: stretch;
}

.chart-layout .chart-card {
  margin-bottom: 0;
}

.distribution-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
  padding: 22px 23px;
}

.distribution-section {
  margin-top: 22px;
}

.distribution-section h3 {
  font: 700 13px Manrope, sans-serif;
  color: var(--ink);
  margin: 0 0 12px;
}

#sectorSummary,
#ownerSummary {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.distribution-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  background: #f5f8f8;
  border-radius: 8px;
  font-size: 12px;
  color: var(--ink);
}

.distribution-item strong {
  color: #D95B5B;
  font-size: 13px;
}

.distribution-empty {
  font-size: 12px;
  color: var(--muted);
  margin: 0;
}

@media (max-width: 760px) {
  .chart-layout {
    grid-template-columns: 1fr;
  }
}
/* GRÁFICO DE ROSCA */
.chart-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
  padding: 22px 23px;
  margin-bottom: 26px;
}

.chart-heading h2 {
  font: 700 17px Manrope, sans-serif;
  margin: 0;
  color: var(--ink);
}

.chart-heading p {
  font-size: 12px;
  color: var(--muted);
  margin: 5px 0 0;
}

.chart-content {
  display: flex;
  align-items: center;
  gap: 30px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.donut-chart {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: #e8edef;
  display: grid;
  place-items: center;
  position: relative;
}

.donut-chart::before {
  content: "";
  position: absolute;
  width: 112px;
  height: 112px;
  background: white;
  border-radius: 50%;
}

.donut-center {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.donut-center strong {
  font: 800 27px Manrope, sans-serif;
  color: var(--ink);
}

.donut-center span {
  font-size: 9px;
  letter-spacing: .8px;
  color: var(--muted);
}

.chart-legend {
  display: flex;
  flex-direction: column;
  gap: 13px;
  min-width: 190px;
}

.chart-legend > div {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 12px;
  color: var(--muted);
}

.chart-legend strong {
  margin-left: auto;
  color: var(--ink);
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex: 0 0 10px;
}

.pending-dot {
  background: #D95B5B;
}

.progress-dot {
  background: #E5AD45;
}

.done-dot {
  background: #42a77b;
}

@media (max-width: 520px) {
  .chart-content {
    gap: 20px;
  }

  .donut-chart {
    width: 150px;
    height: 150px;
  }

  .donut-chart::before {
    width: 94px;
    height: 94px;
  }
}


/* FORMULÁRIO INTEGRADO AO LUMINA TECH */
dialog {
  width: min(850px, calc(100% - 40px));
  max-width: 850px;
  max-height: 88vh;
  padding: 0;
  border: none;
  outline: none;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 12px 45px #20323820;
  overflow-y: auto;
}

dialog:focus {
  outline: none;
}

dialog::backdrop {
  background: #142d3266;
  backdrop-filter: blur(2px);
}

dialog form {
  padding: 30px 34px;
}

/* RODAPÉ CENTRALIZADO */
footer {
  width: 100%;
  text-align: center;
  color: #9aa6a9;
  font-size: 11px;
  padding: 24px 0;
  margin: 0 auto;
}
