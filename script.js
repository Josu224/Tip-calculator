document.addEventListener('DOMContentLoaded', function () {

    const billInput = document.getElementById('bill');
    const tipButtons = document.querySelectorAll('.tip-btn[data-value]');
    const customTipInput = document.getElementById('custom-tip');
    const peopleInput = document.getElementById('people');
    const tipAmountDisplay = document.getElementById('tip-amount');
    const totalAmountDisplay = document.getElementById('total-amount');
    const resetBtn = document.getElementById('reset-btn');

    // Add message element for people input
    let peopleMsg = document.getElementById('people-msg');
    if (!peopleMsg) {
        peopleMsg = document.createElement('div');
        peopleMsg.id = 'people-msg';
        peopleMsg.className = 'text-danger small mt-1';
        peopleInput.parentNode.appendChild(peopleMsg);
    }

    let selectedTip = null;

    function getBill() {
        return parseFloat(billInput.value) || 0;
    }

    function getTip() {
        if (selectedTip !== null) return selectedTip;
        const custom = parseFloat(customTipInput.value);
        return custom > 0 ? custom : 0;
    }

    function getPeople() {
        const val = parseInt(peopleInput.value);
        return isNaN(val) ? 1 : val;
    }

    function calculate() {
        const bill = getBill();
        const tipPercent = getTip();
        const people = getPeople();
        if (people < 1) {
            peopleMsg.textContent = 'Minimum number of people is 1.';
            tipAmountDisplay.textContent = '$0.00';
            totalAmountDisplay.textContent = '$0.00';
            resetBtn.disabled = true;
            return;
        } else {
            peopleMsg.textContent = '';
        }
        if (bill > 0 && tipPercent >= 0 && people > 0) {
            const tipTotal = bill * (tipPercent / 100);
            const tipPerPerson = tipTotal / people;
            const totalPerPerson = (bill + tipTotal) / people;
            tipAmountDisplay.textContent = `$${tipPerPerson.toFixed(2)}`;
            totalAmountDisplay.textContent = `$${totalPerPerson.toFixed(2)}`;
            resetBtn.disabled = false;
        } else {
            tipAmountDisplay.textContent = '$0.00';
            totalAmountDisplay.textContent = '$0.00';
            resetBtn.disabled = true;
        }
    }

    tipButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            selectedTip = parseFloat(btn.dataset.value);
            customTipInput.value = '';
            tipButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            calculate();
        });
    });

    customTipInput.addEventListener('input', function () {
        selectedTip = null;
        tipButtons.forEach(b => b.classList.remove('active'));
        calculate();
    });

    billInput.addEventListener('input', calculate);
    peopleInput.addEventListener('input', calculate);

    resetBtn.addEventListener('click', function (e) {
        e.preventDefault();
        billInput.value = '';
        customTipInput.value = '';
        peopleInput.value = '';
        selectedTip = null;
        tipButtons.forEach(b => b.classList.remove('active'));
        peopleMsg.textContent = '';
        calculate();
    });

    calculate();
});