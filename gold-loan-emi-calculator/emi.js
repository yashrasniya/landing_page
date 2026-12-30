// Loan maths for the gold loan / girvi calculator. No DOM, so it can be run in Node.
// `monthlyRate` is a fraction per month (1.5% a month = 0.015).

export const MODES = ['emi', 'interest', 'bullet'];

export function emiAmount(principal, monthlyRate, months) {
    if (!monthlyRate) return principal / months;
    const f = Math.pow(1 + monthlyRate, months);
    return principal * monthlyRate * f / (f - 1);
}

/* Month-by-month schedule.
   emi      – equal instalments on the reducing balance
   interest – interest every month, principal with the last payment
   bullet   – one payment at the end; simple interest, or compounded every
              12 months when `compound` is true (part years stay simple) */
export function schedule({ principal, monthlyRate, months, mode, compound = false }) {
    const rows = [];
    let balance = principal;
    let unpaid = 0;
    const emi = mode === 'emi' ? emiAmount(principal, monthlyRate, months) : 0;

    for (let month = 1; month <= months; month++) {
        const interest = balance * monthlyRate;
        const last = month === months;
        let paid = 0;
        let towardsPrincipal = 0;

        if (mode === 'emi') {
            towardsPrincipal = last ? balance : emi - interest;
            paid = towardsPrincipal + interest;
            balance -= towardsPrincipal;
        } else if (mode === 'interest') {
            towardsPrincipal = last ? balance : 0;
            paid = interest + towardsPrincipal;
            balance -= towardsPrincipal;
        } else {
            unpaid += interest;
            if (last) {
                paid = balance + unpaid;
                towardsPrincipal = principal;
                balance = 0;
                unpaid = 0;
            } else if (compound && month % 12 === 0) {
                balance += unpaid;
                unpaid = 0;
            }
        }
        rows.push({ month, paid, interest, principal: towardsPrincipal, balance: balance + unpaid });
    }

    const total = rows.reduce((sum, r) => sum + r.paid, 0);
    return { rows, total, totalInterest: total - principal, first: rows[0].paid, last: rows[months - 1].paid };
}

// Highest share of the item's value that RBI-regulated lenders may lend for personal use.
export function rbiMaxLtv(amount) {
    if (amount <= 250000) return 85;
    if (amount <= 500000) return 80;
    return 75;
}
