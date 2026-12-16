'use strict';

const el = id => document.getElementById(id);
const inputs = Array.from(document.querySelectorAll('input[type=number]'));
const count = n => n.toLocaleString('en-US');
const money = (n, minimum = 2, maximum = minimum) => n.toLocaleString('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: minimum, maximumFractionDigits: maximum
});

function readQuote(id, errors) {
  const pieces = el('pieces' + id);
  const size = el('size' + id);
  const price = el('price' + id);
  const validCount = f => f.validity.valid && /^\d+$/.test(f.value);
  for (const f of [pieces, size]) f.setAttribute('aria-invalid', String(!validCount(f)));
  const countsOK = validCount(pieces) && validCount(size);
  const priceOK = price.validity.valid && /^(?:\d+\.?\d{0,2}|\.\d{1,2})$/.test(price.value);
  price.setAttribute('aria-invalid', String(!priceOK));
  if (!priceOK) errors.add('Use a bottle cost of $0.01 to $100,000 with up to two decimal places.');
  if (!countsOK) errors.add('Use whole gummy counts from 1 to 10,000.');
  const full = countsOK ? Math.floor(pieces.valueAsNumber / size.valueAsNumber) : 0;
  if (countsOK && full === 0) {
    size.setAttribute('aria-invalid', 'true');
    errors.add('Quote ' + id + ' needs enough gummies for at least one full serving.');
  }
  el('full' + id).textContent = countsOK ? count(full) : '—';
  el('left' + id).textContent = countsOK ? count(pieces.valueAsNumber % size.valueAsNumber) : '—';
  return { id, full, cents: Math.round(price.valueAsNumber * 100) };
}

function update() {
  const errors = new Set();
  const a = readQuote('A', errors);
  const b = readQuote('B', errors);
  el('error').textContent = Array.from(errors).join(' ');
  el('error').hidden = !errors.size;
  const matched = el('same').checked;
  el('chart').hidden = !!errors.size;
  el('breakEven').hidden = !matched || !!errors.size;
  for (const key of ['costA', 'costB', 'target', 'detail']) el(key).textContent = '';
  if (errors.size) {
    el('summary').textContent = 'Check the highlighted entries to finish the comparison.';
    return;
  }

  const ac = a.cents / (100 * a.full);
  const bc = b.cents / (100 * b.full);
  // Compare integer cross-products so display rounding cannot introduce a tie.
  const ax = a.cents * b.full;
  const bx = b.cents * a.full;
  let places = 3;
  while (places < 12 && (Math.min(ac, bc).toFixed(places) == 0 ||
      (ax !== bx && ac.toFixed(places) === bc.toFixed(places)))) places++;
  for (const [id, cost] of [['A', ac], ['B', bc]]) {
    el('cost' + id).textContent = money(cost, places);
    el('bar' + id).style.width = (100 * cost / Math.max(ac, bc)) + '%';
  }
  if (!matched) {
    el('summary').textContent = 'These costs are for reference only. Align the formulas and delivery terms before comparing prices.';
    return;
  }

  if (ax === bx) {
    el('summary').textContent = 'Both quotes cost the same per full serving.';
  } else {
    const diff = 100 * Math.abs(ax - bx) / Math.max(ax, bx);
    const percent = diff < 0.05 ? 'less than 0.1%' : diff > 99.95 ? 'over 99.9%' : diff.toFixed(1) + '%';
    el('summary').textContent = 'Quote ' + (ax < bx ? 'A' : 'B') + ' saves ' + percent + ' per serving compared with ' + (ax < bx ? 'B.' : 'A.');
  }
  const exact = ax % a.full === 0;
  const target = ax / a.full;
  el('target').textContent = exact ? money(target / 100) : '≈ ' + money(target / 100, 3, 6);
  if (!exact) {
    el('detail').textContent = target < 1
      ? 'The break-even price is below one cent per bottle.'
      : 'The highest whole-cent price that keeps B at or below A’s cost per serving is ' + money(Math.floor(target) / 100) + '.';
  } else if (ax === bx) {
    el('detail').textContent = 'Quote B is already at its break-even price.';
  } else {
    el('detail').textContent = 'Quote B is ' + money(Math.abs(b.cents - target) / 100) +
      (bx > ax ? ' above' : ' below') + ' the price that matches A’s cost per serving.';
  }
}

for (const field of inputs) field.addEventListener('input', update);
el('same').addEventListener('change', update);
el('reset').addEventListener('click', () => {
  for (const field of inputs) field.value = field.defaultValue;
  el('same').checked = true;
  update();
});
el('print').addEventListener('click', () => window.print());
update();

