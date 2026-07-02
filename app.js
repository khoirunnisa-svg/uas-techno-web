const API_URL = 'http://localhost:3000/api/mahasiswa';
const form = document.getElementById('mahasiswa-form');
const tbody = document.querySelector('#mahasiswa-table tbody');

const studentIdInput = document.getElementById('student-id');
const nimInput = document.getElementById('nim');
const namaInput = document.getElementById('nama');
const jurusanInput = document.getElementById('jurusan');

const btnSave = document.getElementById('btn-save');
const btnApi = document.getElementById('btn-api');
const btnCancel = document.getElementById('btn-cancel');
const formTitle = document.getElementById('form-title');

let isEdit = false;

// Ambil dan Tampilkan Data (READ)
async function fetchMahasiswa() {
    const res = await fetch(API_URL);
    const data = await res.json();
    tbody.innerHTML = '';
    data.forEach(mhs => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${mhs.nim}</td>
            <td>${mhs.nama}</td>
            <td>${mhs.jurusan}</td>
            <td><em>"${mhs.quote}"</em></td>
            <td>
                <button onclick="editData(${mhs.id}, '${mhs.nim}', '${mhs.nama}', '${mhs.jurusan}', '${mhs.quote}')" class="btn btn-primary" style="padding:5px 10px;">Edit</button>
                <button onclick="deleteData(${mhs.id})" class="btn btn-danger" style="padding:5px 10px;">Hapus</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Simpan Data Manual (CREATE / UPDATE)
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = { nim: nimInput.value, nama: namaInput.value, jurusan: jurusanInput.value };

    if (isEdit) {
        // Operasi UPDATE
        const id = studentIdInput.value;
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...payload, quote: form.dataset.currentQuote })
        });
        resetForm();
    } else {
        // Operasi CREATE Manual
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...payload, quote: "Belajar teknologi web menyenangkan!" })
        });
    }
    form.reset();
    fetchMahasiswa();
});

// Simpan dengan Integrasi API Publik (Mengambil Quote Acak)
btnApi.addEventListener('click', async () => {
    if (!nimInput.value || !namaInput.value || !jurusanInput.value) {
        alert('Mohon isi semua field terlebih dahulu!');
        return;
    }
    const payload = { nim: nimInput.value, nama: namaInput.value, jurusan: jurusanInput.value };
    
    // Panggil Endpoint Integrasi API Publik di Backend
    const res = await fetch(`${API_URL}/random-quote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    
    if(res.ok) {
        form.reset();
        fetchMahasiswa();
    } else {
        const err = await res.json();
        alert(err.error);
    }
});

// Set Form ke Mode Edit
window.editData = (id, nim, nama, jurusan, quote) => {
    isEdit = true;
    formTitle.innerText = "Edit Data Mahasiswa";
    studentIdInput.value = id;
    nimInput.value = nim;
    namaInput.value = nama;
    jurusanInput.value = jurusan;
    form.dataset.currentQuote = quote; // Simpan quote lama agar tidak hilang saat edit

    btnApi.classList.add('hidden');
    btnCancel.classList.remove('hidden');
    btnSave.innerText = "Perbarui Data";
};

// Hapus Data (DELETE)
window.deleteData = async (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        fetchMahasiswa();
    }
};

// Reset Form Pembatalan Edit
btnCancel.addEventListener('click', resetForm);

function resetForm() {
    isEdit = false;
    formTitle.innerText = "Tambah Mahasiswa Baru";
    form.reset();
    btnApi.classList.remove('hidden');
    btnCancel.classList.add('hidden');
    btnSave.innerText = "Simpan Manual";
}

// Jalankan pengambilan data pertama kali saat halaman dimuat
fetchMahasiswa();