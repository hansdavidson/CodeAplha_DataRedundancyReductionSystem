function renderTable() {
    const db = JSON.parse(localStorage.getItem('myCloudDb')) || [];
    const tbody = document.getElementById('logBody');
    tbody.innerHTML = db.map(item => `<tr><td>${item.hash.substring(0,10)}...</td><td>${item.time}</td></tr>`).join('');
}

function processData() {
    const input = document.getElementById('dataInput');
    const statusBanner = document.getElementById('statusBanner');
    const db = JSON.parse(localStorage.getItem('myCloudDb')) || [];
    const hash = btoa(input.value); 

    if (db.find(item => item.hash === hash)) {
        window.location.href = 'error.html';
        return;
    }

    db.push({ hash, time: new Date().toLocaleTimeString() });
    localStorage.setItem('myCloudDb', JSON.stringify(db));
    
    // Show success message
    statusBanner.textContent = " Data Successfully Appended to Cloud";
    statusBanner.className = ""; 
    setTimeout(() => statusBanner.className = "hidden", 300000);
    
    input.value = '';
    renderTable();
}

renderTable();