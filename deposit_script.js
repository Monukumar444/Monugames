// 1. आपकी सही UPI ID और नाम
const MY_UPI_ID = "ashokkumarbaght-2@okaxis"; 
const MY_NAME = "Ashok kumar Baght"; 

let currentAmount = 0;

function selectAmount(amt) {
    currentAmount = amt;
    
    // UPI पेमेंट लिंक (बिना किसी गलती के)
    const upiLink = `upi://pay?pa=${MY_UPI_ID}&pn=${encodeURIComponent(MY_NAME)}&am=${amt}&cu=INR`;
    
    // QR कोड जनरेट करने के लिए सही API लिंक
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiLink)}`;
    
    // UI अपडेट करना: स्कैनर और UTR सेक्शन दिखाना
    document.getElementById('qr-area').style.display = 'block';
    document.getElementById('utr-section').style.display = 'block';
    
    // QR कोड इमेज को बॉक्स में सेट करना
    document.getElementById('qr-code').innerHTML = `
        <img src="${qrUrl}" alt="Scan to Pay ₹${amt}" 
        style="border: 5px solid white; border-radius: 10px; width: 220px; height: 220px; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">
        <p style="margin-top:10px; font-weight:bold; color: #fff;">₹${amt} स्कैन करके पे करें</p>
    `;
    document.getElementById('display-amount').innerText = `भुगतान राशि: ₹${amt}`;
}

async function submitPayment() {
    const utr = document.getElementById('utr-input').value;
    
    if (utr.length < 12) {
        alert("कृपया सही 12-अंकों का UTR नंबर डालें।");
        return;
    }

    // एडमिन पैनल (routes.ts) को डेटा भेजना
    try {
        const response = await fetch('/api/deposits', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                amount: currentAmount,
                utrNumber: utr,
                status: 'pending' // यहाँ पेंडिंग रहेगा ताकि आप एडमिन पैनल में देख सकें
            })
        });

        if (response.ok) {
            alert("सफलता! आपकी पेमेंट रिक्वेस्ट भेज दी गई है। एडमिन पैनल चेक करें।");
            window.location.reload(); 
        } else {
            alert("सर्वर से कनेक्शन नहीं हो पाया।");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("कुछ तकनीकी खराबी है।");
    }
}
