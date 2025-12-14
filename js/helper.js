// js/helper.js (Local Storage Mode)

// --- Konfigurasi dan Data Dummy ---
const STORAGE_KEY = 'pengaduanData';

const USER_CREDENTIALS = {
    'adminug1': { password: 'ug2025', role: 'admin', nama: 'Risa Amelia' },
    'daniswararzy': { password: 'danis123', role: 'mahasiswa', nama: 'Daniswara Rizky Ramadhan', nim: '50423338' },
    'indrapras': { password: 'pass123', role: 'mahasiswa', nama: 'Indra Prasetya', nim: '50422005' },
    'sitianisa': { password: 'pass123', role: 'mahasiswa', nama: 'Siti Anisa Putri', nim: '50421775' },
    'bagaswidya': { password: 'pass123', role: 'mahasiswa', nama: 'Bagas Widya Utama', nim: '50425661' },
    'febyanti': { password: 'pass123', role: 'mahasiswa', nama: 'Feby Anti Lestari', nim: '50423990' },
    'rezafadillah': { password: 'pass123', role: 'mahasiswa', nama: 'Reza Fadillah', nim: '50423123' }
};

const BIODATA_MAHASISWA_BY_NIM = {
    '50423338': { 
        username: 'daniswararzy',
        nama: 'Daniswara Rizky Ramadhan',
        nim: '50423338',
        jurusan: 'Sistem Informasi',
        kelas: '3IA16', 
        email: 'daniswarazra@student.gunadarma.ac.id'
    },
    '50422005': { 
        username: 'indrapras',
        nama: 'Indra Prasetya',
        nim: '50422005',
        jurusan: 'Teknik Industri',
        kelas: '3IA10', 
        email: 'indra.p@student.gunadarma.ac.id'
    },
    '50421775': { 
        username: 'sitianisa',
        nama: 'Siti Anisa Putri',
        nim: '50421775',
        jurusan: 'Akuntansi',
        kelas: '4EB02', 
        email: 'siti.a@student.gunadarma.ac.id'
    },
    '50425661': { 
        username: 'bagaswidya',
        nama: 'Bagas Widya Utama',
        nim: '50425661',
        jurusan: 'Ilmu Komunikasi',
        kelas: '3IK01', 
        email: 'bagas.w@student.gunadarma.ac.id'
    },
    '50423990': { 
        username: 'febyanti',
        nama: 'Feby Anti Lestari',
        nim: '50423990',
        jurusan: 'Sistem Informasi',
        kelas: '2IA12', 
        email: 'feby.l@student.gunadarma.ac.id'
    },
    '50423123': { 
        username: 'rezafadillah',
        nama: 'Reza Fadillah',
        nim: '50423123',
        jurusan: 'Manajemen',
        kelas: '5EA05', 
        email: 'reza.f@student.gunadarma.ac.id'
    }
};

// --- Fungsi Local Storage ---
function getPengaduan() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function savePengaduan(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}