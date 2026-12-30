import { schedule, rbiMaxLtv } from './emi.js';
import { initAnalytics } from '../src/analytics.js';
import './calculator.css';

initAnalytics();

const $ = id => document.getElementById(id);
const rupees = n => '₹' + Math.round(n).toLocaleString('en-IN');
const num = id => Math.max(0, parseFloat($(id).value) || 0);
const T = {
    en: {
        hint: (p100, year) => `₹${p100} per ₹100 a month = ${year}% a year`,
        emi: 'Monthly EMI', interest: 'Monthly interest', bullet: 'Pay at the end',
        forMonths: m => `for ${m} months`,
        then: (amount, m) => `then ${amount} in month ${m}`,
        oneAfter: m => `one payment after ${m} months`,
        bar: (total, loan, interest) => `Of ${total}, ${loan} is the loan and ${interest} is interest`,
        overCap: (cap, atEnd) => `Banks and NBFCs may not lend this much: the RBI limit for this loan size is ${cap}% of the value`
            + (atEnd ? ', counting the interest due at the end.' : '.'),
        overTenure: 'Banks and NBFCs limit pay-at-the-end loans for personal use to 12 months.',
    },
    hi: {
        hint: (p100, year) => `₹${p100} सैकड़ा महीना = ${year}% सालाना`,
        emi: 'मासिक EMI', interest: 'मासिक ब्याज', bullet: 'आखिर में देना होगा',
        forMonths: m => `${m} महीने तक`,
        then: (amount, m) => `फिर महीना ${m} में ${amount}`,
        oneAfter: m => `${m} महीने बाद एक भुगतान`,
        bar: (total, loan, interest) => `${total} में ${loan} लोन और ${interest} ब्याज है`,
        overCap: (cap, atEnd) => `बैंक और NBFC इतना लोन नहीं दे सकते: इस रकम के लिए RBI की सीमा कीमत का ${cap}% है`
            + (atEnd ? ', आखिर में बनने वाले ब्याज सहित।' : '।'),
        overTenure: 'बैंक और NBFC निजी ज़रूरत वाले एकमुश्त लोन 12 महीने तक ही देते हैं।',
    },
}[document.documentElement.lang.slice(0, 2)];
const checked = name => document.querySelector(`input[name="${name}"]:checked`).value;

// Keeps each slider and its number box showing the same value.
document.querySelectorAll('input[type="range"][data-for]').forEach(range => {
    const box = $(range.dataset.for);
    range.addEventListener('input', () => { box.value = range.value; update(); });
    box.addEventListener('input', () => { range.value = box.value; });
});

function itemValue() {
    if (checked('valueMode') === 'value') return num('itemValue');
    return num('weight') * num('ratePerGram') * Number($('purity').value) / 24;
}

function update() {
    const byWeight = checked('valueMode') === 'weight';
    $('byWeight').hidden = !byWeight;
    $('byValue').hidden = byWeight;

    const value = itemValue();
    const ltv = Math.min(num('ltv'), 100);
    const principal = value * ltv / 100;
    const perYear = $('rateUnit').value === 'year';
    const rate = num('rate');
    const monthlyRate = (perYear ? rate / 12 : rate) / 100;
    const months = Math.min(120, Math.max(1, Math.round(num('months'))));
    const mode = checked('mode');
    $('compoundRow').hidden = mode !== 'bullet';

    $('rateHint').textContent = rate
        ? T.hint(+(monthlyRate * 100).toFixed(3), +(monthlyRate * 1200).toFixed(2))
        : '';
    $('valueOut').textContent = rupees(value);
    $('principalOut').textContent = rupees(principal);

    const ready = principal > 0;
    $('results').hidden = !ready;
    $('empty').hidden = ready;
    if (!ready) return;

    const s = schedule({ principal, monthlyRate, months, mode, compound: $('compound').checked });
    const headline = {
        emi: [T.emi, s.first, T.forMonths(months)],
        interest: [T.interest, principal * monthlyRate, T.then(rupees(s.last), months)],
        bullet: [T.bullet, s.total, T.oneAfter(months)],
    }[mode];
    $('headLabel').textContent = headline[0];
    $('headValue').textContent = rupees(headline[1]);
    $('headNote').textContent = headline[2];
    $('interestOut').textContent = rupees(s.totalInterest);
    $('totalOut').textContent = rupees(s.total);

    const share = s.total ? principal / s.total * 100 : 100;
    $('bar').style.setProperty('--share', share + '%');
    $('bar').setAttribute('aria-label',
        T.bar(rupees(s.total), rupees(principal), rupees(s.totalInterest)));

    // RBI counts interest due at maturity for pay-at-the-end loans.
    const cap = rbiMaxLtv(principal);
    const used = value ? (mode === 'bullet' ? s.total : principal) / value * 100 : 0;
    const notes = [];
    if (used > cap + 0.01) {
        notes.push(T.overCap(cap, mode === 'bullet'));
    }
    if (mode === 'bullet' && months > 12) {
        notes.push(T.overTenure);
    }
    $('warning').textContent = notes.join(' ');
    $('warning').hidden = !notes.length;

    $('rows').innerHTML = s.rows.map(r =>
        `<tr><td>${r.month}</td><td>${rupees(r.paid)}</td><td>${rupees(r.interest)}</td>`
        + `<td>${rupees(r.principal)}</td><td>${rupees(r.balance)}</td></tr>`).join('');
}

$('calc').addEventListener('input', update);
$('calc').addEventListener('change', update);
$('calc').addEventListener('submit', e => e.preventDefault());

// Carry what was typed over to the other language.
const KEY = 'emi-inputs';
const fields = [...$('calc').querySelectorAll('input:not([type="range"]), select')];
const isToggle = el => el.type === 'radio' || el.type === 'checkbox';
document.querySelector('a.lang').addEventListener('click', () => {
    sessionStorage.setItem(KEY, JSON.stringify(fields.map(el => (isToggle(el) ? el.checked : el.value))));
});
const saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
if (saved) {
    sessionStorage.removeItem(KEY);
    fields.forEach((el, i) => { el[isToggle(el) ? 'checked' : 'value'] = saved[i]; });
    document.querySelectorAll('input[type="range"][data-for]').forEach(r => { r.value = $(r.dataset.for).value; });
}
update();
