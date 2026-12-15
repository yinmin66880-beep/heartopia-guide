// Filter the existing guide table. Keep it usable without scripts.
(() => {
  const catalog = document.querySelector('[data-catalog]');
  if (!catalog) return;
  const controls = catalog.querySelector('.catalog-tools');
  const input = controls.querySelector('input');
  const status = controls.querySelector('[role="status"]');
  const clear = controls.querySelector('button');
  const table = catalog.querySelector('table');
  const labels = Array.from(table.tHead.rows[0].cells, th => th.textContent.trim());
  const normalize = text => text.normalize('NFKC').toLowerCase()
    .replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96))
    .replace(/\s+/g, '');
  const records = Array.from(table.tBodies[0].rows, row => {
    const fields = Array.from(row.cells, (cell, i) => {
      cell.dataset.label = labels[i];
      return normalize(cell.textContent);
    });
    return { row, fields };
  });

  function filter() {
    const words = input.value.normalize('NFKC').trim().split(/\s+/).map(normalize);
    let count = 0;
    for (const { row, fields } of records) {
      row.hidden = !words.every(word => fields.some(field => field.includes(word)));
      if (!row.hidden) count++;
    }
    status.textContent = count ? count + ' / ' + records.length + ' 件' : '該当なし。別の言葉で検索してください。';
    clear.disabled = !input.value;
  }
  input.addEventListener('input', filter);
  clear.addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
  filter();
  catalog.classList.add('is-ready');
  controls.hidden = false;
})();
