const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const swapBtn = document.getElementById("swapBtn");
const msgText = document.getElementById("msg");

const updateExchangeRate = async () => {
    let amountVal = amountInput.value;
    if (amountVal === "" || amountVal < 1) {
        amountVal = 1;
        amountInput.value = "1";
    }

    msgText.innerText = "Fetching rate...";

    try {
        const from = fromCurrency.value;
        const to = toCurrency.value;
        const url = `https://api.frankfurter.app/latest?amount=${amountVal}&from=${from}&to=${to}`;

        let response = await fetch(url);
        let data = await response.json();
        
        let rate = data.rates[to];
        msgText.innerText = `${amountVal} ${from} = ${rate.toFixed(2)} ${to}`;
    } catch (error) {
        msgText.innerText = "Something went wrong. Try again.";
    }
};

// Swap button functionality
swapBtn.addEventListener("click", () => {
    let tempCode = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = tempCode;
    updateExchangeRate();
});

// Update rate on input or selection change
[amountInput, fromCurrency, toCurrency].forEach(el => {
    el.addEventListener("change", updateExchangeRate);
});

// Initial call when page loads
window.addEventListener("load", updateExchangeRate);