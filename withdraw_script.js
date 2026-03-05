async function requestWithdraw() {
    const amount = document.getElementById('withdraw-amount').value;
    const details = document.getElementById('bank-details').value;
    const ifsc = document.getElementById('ifsc-code').value;

    // बेसिक चेक
    if (amount < 100) {
        alert("कम से कम ₹100 का विड्रॉल करें।");
        return;
    }
    if (details === "") {
        alert("कृपया बैंक या UPI जानकारी भरें।");
        return;
    }

    // सर्वर को रिक्वेस्ट भेजना
    try {
        const response = await fetch('/api/withdrawals', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                amount: amount,
                bankInfo: details,
                ifsc: ifsc,
                status: 'pending'
            })
        });

        if (response.ok) {
            alert("विड्रॉल रिक्वेस्ट भेज दी गई है! पैसे जल्द ही क्रेडिट होंगे।");
            window.location.reload();
        } else {
            const error = await response.json();
            alert("एरर: " + error.message);
        }
    } catch (err) {
        alert("सर्वर एरर! कृपया लॉगिन चेक करें।");
    }
}
