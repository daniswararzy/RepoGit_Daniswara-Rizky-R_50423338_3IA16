// js/main.js (Membutuhkan helper.js dan crud.js)

// --- DOM Elemen ---
const loginView = document.getElementById('login-view');
const mahasiswaView = document.getElementById('mahasiswa-view');
const adminView = document.getElementById('admin-view');
const mainNav = document.getElementById('main-nav');
const btnAdmin = document.getElementById('show-admin');
const btnMahasiswa = document.getElementById('show-mahasiswa');
const loginFaqContainer = document.getElementById('login-faq-container');
const mahasiswaFaqContainer = document.getElementById('mahasiswa-faq-section');
const adminFaqContainer = document.getElementById('admin-faq-section');

// --- Fungsi Render FAQ Login ---
function renderLoginFaq(role = null) {
    let content = '';
    
    if (!role) {
         content = `
            <p style="color: #6c757d; font-style: italic;">Silakan masukkan **Username** Anda terlebih dahulu untuk melihat informasi login yang relevan (Mahasiswa atau Admin).</p>
         `;
    } else if (role === 'admin') {
         content = `
            <p style="color: #dc3545; font-weight: bold;">AKSES ADMINISTRATOR</p>
            <p><strong>Username & Password</strong>: Akun ini dibuat dan dikelola oleh **Staff Kampus**.</p>
            <p>Gunakan kredensial yang telah diberikan kepada Anda (misalnya, akun **Demo Admin:** <code>adminug1</code> / <code>ug2025</code>).</p>
         `;
    } else if (role === 'mahasiswa') {
         content = `
            <p style="color: #007bff; font-weight: bold;">AKSES MAHASISWA</p>
            <p><strong>Username & Password</strong>: Gunakan kredensial Anda pada **Studentsite**.</p>
            <p>Akun ini terintegrasi dengan data akademik Anda (misalnya, akun **Demo Mahasiswa:** <code>daniswararzy</code> / <code>danis123</code>).</p>
         `;
    } else if (role === 'unknown') {
         content = `
            <p style="color: #ffc107; font-weight: bold;">PERINGATAN</p>
            <p>Username yang Anda masukkan tidak dikenali. Pastikan Anda mengetik dengan benar (case-sensitive) atau hubungi administrator.</p>
         `;
    }
    
    loginFaqContainer.innerHTML = content;
}

// --- Fungsi Render FAQ Mahasiswa ---
function renderMahasiswaFaq() {
    mahasiswaFaqContainer.innerHTML = `
        <h3 style="margin-top: 20px; color: #333;">Pertanyaan Umum (FAQ) Pengajuan</h3>
        
        <div class="faq-item card">
            <h4>1. Bagaimana cara mengetahui status pengaduan?</h4>
            <p>Anda dapat melihat status terbaru pada tabel Riwayat Pengaduan Saya. Status **Selesai** atau **Ditolak** menunjukkan tindak lanjut sudah dilakukan, disertai **Catatan Admin**.</p>
        </div>
        
        <div class="faq-item card">
            <h4>2. Apakah saya bisa mengunggah file?</h4>
            <p>Ya, Anda dapat menempelkan **Link URL** dari file atau foto (misalnya dari Google Drive atau Imgur) pada kolom yang tersedia untuk memperjelas kendala Anda.</p>
        </div>
        
        <div class="faq-item card">
            <h4>3. Bagaimana saya akan dihubungi jika kendala sudah teratasi?</h4>
            <p>Seluruh proses update, termasuk notifikasi, **Catatan Admin**, dan **Lampiran (jika ada)**, akan dikirimkan melalui **Email Pribadi** dan **Nomor WhatsApp** yang Anda cantumkan pada saat pengajuan form.</p>
        </div>
    `;
}

// --- Fungsi Render FAQ Admin ---
function renderAdminFaq() {
    adminFaqContainer.innerHTML = `
        <h3 style="margin-top: 0; color: #333;">Panduan Dashboard Admin</h3>
        
        <div class="faq-item" style="border-left-color: #007bff;">
            <h4>Pengelompokan Status</h4>
            <p>Tab **Selesai/Ditolak** menggabungkan pengaduan yang sudah ditindaklanjuti (status: *Selesai*) dan yang tidak dapat ditindaklanjuti (status: *Ditolak*).</p>
        </div>
        
        <div class="faq-item" style="border-left-color: #28a745;">
            <h4>Cara Update Status</h4>
            <p>Klik tombol **Detail & Status**. Selalu tambahkan **Catatan Admin** yang jelas saat mengubah status menjadi *Diproses*, *Selesai*, atau *Ditolak*.</p>
        </div>
        
        <div class="faq-item" style="border-left-color: #ffc107;">
            <h4>Lihat Lampiran Mahasiswa</h4>
            <p>Untuk melihat foto atau file yang diunggah Mahasiswa, Anda dapat melihatnya di tabel riwayat atau melalui detail pengaduan di modal status update.</p>
        </div>
    `;
}

// --- Fungsi Tampilan Biodata ---
function renderMahasiswaDashboard() {
    const currentUsername = sessionStorage.getItem('currentUsername');
    
    const userDetails = USER_CREDENTIALS[currentUsername];
    const currentNIM = userDetails ? userDetails.nim : null;
    
    const biodata = BIODATA_MAHASISWA_BY_NIM[currentNIM]; 
    const biodataContainer = document.getElementById('mahasiswa-biodata');
    if (biodata) {
        biodataContainer.innerHTML = `
            <h3 style="color: #007bff; margin-bottom: 10px;">Informasi Akun Mahasiswa</h3>
            <p><strong>Nama:</strong> ${biodata.nama}</p>
            <p><strong>NIM/NPM:</strong> ${biodata.nim}</p>
            <p><strong>Jurusan:</strong> ${biodata.jurusan}</p>
            <p><strong>Kelas:</strong> ${biodata.kelas || '-'}</p>
        `;
    }

    renderPengaduan(); 
    renderMahasiswaFaq(); // Panggil FAQ Mahasiswa di dashboard
}


// --- Fungsionalitas Login & Sesi ---

function updateView(currentRole) {
    // Navigasi Tampilan
    loginView.classList.add('hidden-view');
    mahasiswaView.classList.add('hidden-view');
    adminView.classList.add('hidden-view');
    mainNav.classList.remove('hidden-view');
    btnAdmin.classList.add('hidden-view'); 
    btnMahasiswa.classList.add('hidden-view');
    loginFaqContainer.classList.add('hidden-view');

    if (currentRole === 'admin') {
        adminView.classList.remove('hidden-view');
        btnAdmin.classList.remove('hidden-view');
        renderAdminFaq(); // Panggil FAQ Admin
        
    } else if (currentRole === 'mahasiswa') {
        mahasiswaView.classList.remove('hidden-view');
        btnMahasiswa.classList.remove('hidden-view');
        
    } else {
        // Logout/Halaman Awal
        loginView.classList.remove('hidden-view');
        mainNav.classList.add('hidden-view');
        loginFaqContainer.classList.remove('hidden-view');
        renderLoginFaq(null); // Render FAQ default
    }

    // Render Konten Dashboard
    if (currentRole === 'mahasiswa') {
        renderMahasiswaDashboard();
    } else if (currentRole === 'admin') {
        // Logika Tab Admin default (Menunggu)
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active-tab'));
        document.getElementById('tab-menunggu').classList.add('active-tab');
        currentAdminFilter = 'menunggu'; 
        renderPengaduan();
    }
}

// Event Listener untuk mengupdate FAQ berdasarkan username yang diketik
document.getElementById('login-username').addEventListener('input', function() {
    const username = this.value;
    const user = USER_CREDENTIALS[username];
    
    if (user) {
        renderLoginFaq(user.role);
    } else if (username === '') {
        renderLoginFaq(null); // Jika input kosong
    } else {
        renderLoginFaq('unknown'); // Jika username tidak dikenali
    }
});


document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    const user = USER_CREDENTIALS[username];

    if (user && user.password === password) {
        sessionStorage.setItem('currentRole', user.role);
        sessionStorage.setItem('currentUsername', username); 
        
        if (user.role === 'mahasiswa' && user.nim) {
            sessionStorage.setItem('currentNIM', user.nim);
        }
        
        alert(`Login Berhasil! Selamat datang, ${user.nama}.`);
        updateView(user.role);
    } else {
        alert('Login Gagal! Username atau password salah.');
    }
});

document.getElementById('logout-btn').addEventListener('click', function() {
    sessionStorage.removeItem('currentRole');
    sessionStorage.removeItem('currentUsername');
    sessionStorage.removeItem('currentNIM'); 
    alert('Anda telah logout.');
    updateView(null);
});

// --- Fungsionalitas Navigation ---
document.getElementById('show-mahasiswa').addEventListener('click', function() {
    updateView('mahasiswa');
});

document.getElementById('show-admin').addEventListener('click', function() {
    updateView('admin');
});


// Inisialisasi: Cek status login saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    const role = sessionStorage.getItem('currentRole');
    updateView(role);
    if (!role) {
        renderLoginFaq(null); // Tampilkan FAQ default saat pertama buka
    }
});