let dataMahasiswa = [];

document.addEventListener('DOMContentLoaded', function() {

    const form = document.getElementById('form-mahasiswa');
    const tabelBody = document.getElementById('tabel-body');
    const jumlahDataEl = document.getElementById('jumlah-data');

    form.addEventListener('submit', function(event) {
        
        event.preventDefault();

        const nama = document.getElementById('nama').value;
        const nim = document.getElementById('nim').value;
        const semester = document.getElementById('semester').value;
        const prodi = document.getElementById('prodi').value;
        const email = document.getElementById('email').value;

        const dataBaru = {
            nama: nama,
            nim: nim,
            semester: semester,
            prodi: prodi,
            email: email
        };

        console.log("--- Data Baru Terkirim ---");
        console.log(dataBaru);
        console.log("--------------------------");

        dataMahasiswa.push(dataBaru);

        renderTabel();

        jumlahDataEl.textContent = dataMahasiswa.length;

        form.reset();
    });

    function renderTabel() {
        
        tabelBody.innerHTML = "";

        dataMahasiswa.forEach((data, index) => {
            
            const baris = document.createElement('tr');

            const info = `${data.prodi} - Semester ${data.semester}`;

            baris.innerHTML = `
                <td>${index + 1}</td>
                <td>${data.nama}</td>
                <td>${info}</td>
            `;

            tabelBody.appendChild(baris);
        });
    }

});