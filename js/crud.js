// js/crud.js (Local Storage Mode)

// --- Variabel State Global untuk Filter Admin & Modal ---
let currentAdminFilter = 'menunggu'; 
let currentSearchTerm = '';
let currentPengaduanIdToUpdate = null; 

// --- DOM Modal ---
const statusModal = document.getElementById('status-modal');
const modalCloseBtn = document.getElementById('modal-close');
const statusUpdateForm = document.getElementById('status-update-form');
const notesGroup = document.getElementById('notes-group');
const attachmentGroup = document.getElementById('attachment-group');


// =========================================================
// Fungsionalitas CREATE (Mahasiswa)
// =========================================================
document.getElementById('form-pengaduan').addEventListener('submit', function(e) {
    e.preventDefault(); 

    const newPengaduan = {
        id: 'P' + Date.now().toString().slice(-6), 
        nama: document.getElementById('pengadu-nama').value,
        nim: document.getElementById('pengadu-nim').value, 
        email: document.getElementById('pengadu-email').value,
        wa: document.getElementById('pengadu-wa').value,
        judul: document.getElementById('judul').value,
        kategori: document.getElementById('kategori').value,
        deskripsi: document.getElementById('deskripsi').value,
        
        // --- DATA LAMPIRAN MAHASISWA ---
        mahasiswaPhotoLink: document.getElementById('lampiran-foto').value,
        mahasiswaFileLink: document.getElementById('lampiran-file').value,

        tanggal: new Date().toLocaleDateString('id-ID'),
        status: 'menunggu',
        adminNotes: '', 
        attachmentLink: '' 
    };

    const pengaduanArray = getPengaduan();
    pengaduanArray.push(newPengaduan);
    savePengaduan(pengaduanArray);

    alert('Pengaduan berhasil dikirim! ID Anda: ' + newPengaduan.id);
    this.reset(); 
    renderPengaduan(); 
});


// Fungsi untuk membuat baris tabel (Diperbarui untuk Lampiran Mahasiswa)
function createTableRow(item, isAdmin) {
    const displayId = item.id; 
    const statusClass = `status-${item.status}`;
    const statusText = item.status.charAt(0).toUpperCase() + item.status.slice(1);
    
    // --- TAMPILAN LAMPIRAN MAHASISWA ---
    const mahasiswaAttachments = `
        ${item.mahasiswaPhotoLink ? `<a href="${item.mahasiswaPhotoLink}" target="_blank" style="color:#007bff; display:block;">[Lihat Foto]</a>` : ''}
        ${item.mahasiswaFileLink ? `<a href="${item.mahasiswaFileLink}" target="_blank" style="color:blue; display:block;">[Lihat File]</a>` : ''}
        ${!item.mahasiswaPhotoLink && !item.mahasiswaFileLink ? 'Tidak ada' : ''}
    `;
    
    // Tampilan Mahasiswa 
    let rowHTML = `
        <tr>
            <td>${displayId}</td> 
            <td>${item.tanggal}</td>
            <td>${item.judul}</td>
            <td class="${statusClass}">${statusText}</td>
            <td>${mahasiswaAttachments}</td> 
            <td>
                ${item.adminNotes ? `<p>${item.adminNotes}</p>` : 'Menunggu pembaruan Admin'}
                ${item.attachmentLink ? `<a href="${item.attachmentLink}" target="_blank" style="color:#007bff; display:block;">[Lihat Lampiran Admin]</a>` : ''}
            </td>
        </tr>
    `;
    
    // Tampilan Admin 
    if (isAdmin) {
        const kontakDetail = `
            <a href="mailto:${item.email}" title="Email">${item.email}</a><br>
            <a href="https://wa.me/${item.wa.replace(/\D/g,'')}" target="_blank" title="WhatsApp">${item.wa}</a>
        `;
        
        rowHTML = `
            <tr>
                <td>${displayId}</td> 
                <td>${item.tanggal}</td>
                <td>${item.nim}</td>
                <td>${item.nama}</td>
                <td>${kontakDetail}</td>
                <td class="${statusClass}">${statusText}</td>
                <td>
                    <button class="btn primary status-change-modal" data-id="${item.id}">Detail & Status</button>
                    <button class="btn danger delete-btn" data-id="${item.id}">Hapus</button>
                </td>
            </tr>
        `;
    }
    return rowHTML;
}


// =========================================================
// Fungsionalitas READ & Filter - Local Storage
// =========================================================
function renderPengaduan() {
    const data = getPengaduan();
    const adminList = document.getElementById('admin-list');
    const mahasiswaList = document.getElementById('mahasiswa-list');
    
    adminList.innerHTML = '';
    mahasiswaList.innerHTML = '';

    const currentNIM = sessionStorage.getItem('currentNIM'); 

    // 1. FILTERING DATA ADMIN (Berdasarkan Tab & Search)
    let filteredDataAdmin = data.filter(item => {
        let statusMatch;

        if (currentAdminFilter === 'selesai') {
            // Gabungkan status 'selesai' dan 'ditolak'
            statusMatch = (item.status === 'selesai' || item.status === 'ditolak');
        } else {
            statusMatch = item.status === currentAdminFilter;
        }
        
        const searchLower = currentSearchTerm.toLowerCase();
        const searchMatch = !searchLower || 
                            item.id.toLowerCase().includes(searchLower) ||
                            item.nim.toLowerCase().includes(searchLower) ||
                            item.nama.toLowerCase().includes(searchLower) ||
                            item.judul.toLowerCase().includes(searchLower);
        
        return statusMatch && searchMatch;
    });

    // RENDER DATA ADMIN
    if (filteredDataAdmin.length === 0) {
         adminList.innerHTML = `<tr><td colspan="7">Tidak ada data pengaduan dengan status ${currentAdminFilter}.</td></tr>`;
    } else {
         filteredDataAdmin.forEach(item => {
             adminList.innerHTML += createTableRow(item, true);
         });
    }

    // 2. RENDER DATA MAHASISWA (Filter berdasarkan NIM)
    if (currentNIM) {
        const filteredDataMahasiswa = data.filter(item => item.nim === currentNIM);
        
        if (filteredDataMahasiswa.length === 0) {
             mahasiswaList.innerHTML = `<tr><td colspan="6">Belum ada riwayat pengaduan yang dibuat oleh NIM ${currentNIM}.</td></tr>`;
        } else {
             filteredDataMahasiswa.forEach(item => {
                 mahasiswaList.innerHTML += createTableRow(item, false);
             });
        }
    }
}


// --- Logika Kontrol Modal Notes (Diperbaiki: Hanya menunggu yang tanpa notes) ---
function toggleNotesVisibility(status) {
    if (status === 'menunggu') { 
        notesGroup.classList.add('hidden-view');
        attachmentGroup.classList.add('hidden-view');
        document.getElementById('admin-notes').value = ''; 
        document.getElementById('admin-attachment').value = '';
    } else {
        notesGroup.classList.remove('hidden-view');
        attachmentGroup.classList.remove('hidden-view');
    }
}

document.querySelectorAll('#status-update-form input[name="status"]').forEach(radio => {
    radio.addEventListener('change', function() {
        toggleNotesVisibility(this.value);
    });
});


// --- Fungsionalitas Modal Update Status & DELETE ---

document.getElementById('admin-list').addEventListener('click', function(e) {
    const target = e.target;
    const id = target.dataset.id;
    
    if (target.classList.contains('status-change-modal')) {
        currentPengaduanIdToUpdate = id;
        document.getElementById('modal-id').textContent = id;
        
        // Ambil data dari Local Storage untuk mengisi modal
        const data = getPengaduan();
        const item = data.find(p => p.id === id);
        
        if (item) {
             document.getElementById('admin-notes').value = item.adminNotes || '';
             document.getElementById('admin-attachment').value = item.attachmentLink || '';
             
             const radioBtn = document.querySelector(`#status-update-form input[name="status"][value="${item.status}"]`);
             if (radioBtn) radioBtn.checked = true;

             toggleNotesVisibility(item.status);
        }
        statusModal.classList.remove('hidden-view');
        
    } else if (target.classList.contains('delete-btn')) {
        // Logika DELETE Local Storage
        if (confirm(`Yakin ingin menghapus pengaduan dengan ID ${id}?`)) {
            let data = getPengaduan();
            const newData = data.filter(p => p.id !== id);
            savePengaduan(newData);
            renderPengaduan();
            alert('Pengaduan berhasil dihapus.');
        }
    }
});


// Tutup Modal
modalCloseBtn.addEventListener('click', () => {
    statusModal.classList.add('hidden-view');
});


// Submit Modal Update (Logika Local Storage)
statusUpdateForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newStatus = document.querySelector('#status-update-form input[name="status"]:checked').value;
    let adminNotes = document.getElementById('admin-notes').value;
    let attachmentLink = document.getElementById('admin-attachment').value;
    
    if (newStatus === 'menunggu') {
        adminNotes = '';
        attachmentLink = '';
    }

    if (currentPengaduanIdToUpdate) {
        let data = getPengaduan();
        const index = data.findIndex(p => p.id === currentPengaduanIdToUpdate);
        
        if (index !== -1) {
             data[index].status = newStatus;
             data[index].adminNotes = adminNotes; 
             data[index].attachmentLink = attachmentLink; 
           
             savePengaduan(data);
            
             // Atur filter admin agar pindah ke tab yang baru diupdate (selesai/ditolak masuk ke tab 'selesai')
             currentAdminFilter = (newStatus === 'selesai' || newStatus === 'ditolak') ? 'selesai' : newStatus;
             
             document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active-tab'));
             const newActiveTab = document.querySelector(`.admin-tab[data-status="${currentAdminFilter}"]`);
             if (newActiveTab) {
                 newActiveTab.classList.add('active-tab');
             }
             
             alert(`Status pengaduan berhasil diupdate menjadi ${newStatus}.`);
             statusModal.classList.add('hidden-view');
             renderPengaduan();
        }
    }
});


// --- Event Listener untuk Tab Admin & Search (tetap sama) ---
document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active-tab'));
        this.classList.add('active-tab');
        currentAdminFilter = this.dataset.status;
        renderPengaduan();
    });
});

document.getElementById('search-input').addEventListener('input', function() {
    currentSearchTerm = this.value;
    renderPengaduan();
});