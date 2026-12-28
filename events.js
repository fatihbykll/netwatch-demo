const events = [
  ['14:36', 'Yedekleme gecikti', 'Orta'],
  ['14:12', 'Disk kapasitesi kritik seviyede', 'Yüksek'],
  ['13:50', 'Planlı bakım tamamlandı', 'Düşük'],
  ['13:24', 'Sertifikanın süresi yaklaşıyor', 'Orta'],
  ['12:48', 'İzleme hizmeti durdu', 'Yüksek'],
  ['12:15', 'Günlük arşivlendi', 'Düşük']
];
const priority = document.querySelector('select');
const table = document.querySelector('tbody');
function render() {
  table.replaceChildren();
  for (const event of events) {
    if (priority.selectedIndex && event[2] !== priority.value) continue;
    const row = table.insertRow();
    row.dataset.level = event[2];
    for (const value of event) row.insertCell().textContent = value;
  }
  document.querySelector('output').textContent = table.rows.length + ' / ' + events.length + ' olay';
}
priority.addEventListener('change', render);
render();
