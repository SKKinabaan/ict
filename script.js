// ==============================
// PORTAL DELIMA SK KINABAAN
// ==============================

let murid = [];

// Papar status
function setStatus(teks, warna = "#1565c0") {
    const loading = document.getElementById("loading");
    loading.innerHTML = teks;
    loading.style.color = warna;
}

// Cari indeks lajur
function cariLajur(header, pilihan) {
    for (let i = 0; i < header.length; i++) {
        let h = header[i].toUpperCase().trim();
        for (let p of pilihan) {
            if (h.includes(p)) return i;
        }
    }
    return -1;
}

// Muat CSV
fetch("murid.csv")
.then(response => response.text())
.then(text => {

    let baris = text.split(/\r?\n/).filter(x => x.trim() !== "");

    let header = baris[0].split(",");

    let idxKP = cariLajur(header, ["NO KP","NO. KP","PENGENALAN"]);
    let idxNama = cariLajur(header, ["NAMA"]);
    let idxKelas = cariLajur(header, ["KELAS"]);
    let idxID = cariLajur(header, ["DELIMA"]);
    let idxPass = cariLajur(header, ["KATA LALUAN","PASSWORD"]);

    for (let i = 1; i < baris.length; i++) {

        let data = baris[i].split(",");

        murid.push({

            kp: (data[idxKP] || "").replace(/\D/g,""),

            nama: data[idxNama] || "",

            kelas: data[idxKelas] || "",

            id: data[idxID] || "",

            password: data[idxPass] || ""

        });

    }

    setStatus("✅ Data berjaya dimuatkan (" + murid.length + " murid)");

})
.catch(() => {

    setStatus("❌ Gagal membaca fail murid.csv","red");

});


// =========================
// SEMAK
// =========================

function semakData(){

    let kp = document
        .getElementById("nokp")
        .value
        .replace(/\D/g,"");

    let jumpa = murid.find(x => x.kp === kp);

    let result = document.getElementById("result");

    if(!jumpa){

        result.classList.add("hidden");

        setStatus("❌ Rekod tidak dijumpai.","red");

        return;

    }

    setStatus("✅ Rekod dijumpai.");

    result.classList.remove("hidden");

    document.getElementById("nama").value =
        jumpa.nama;

    document.getElementById("kelas").value =
        jumpa.kelas;

    document.getElementById("idDelima").value =
        jumpa.id || "Belum diisi";

    document.getElementById("password").value =
        jumpa.password || "Belum diisi";

}


// =========================
// COPY
// =========================

function copyID(){

    let box = document.getElementById("idDelima");

    navigator.clipboard.writeText(box.value);

    alert("ID DELIMa disalin.");

}

function copyPassword(){

    let box = document.getElementById("password");

    navigator.clipboard.writeText(box.value);

    alert("Kata laluan disalin.");

}


// =========================
// SHOW PASSWORD
// =========================

function togglePassword(){

    let pass = document.getElementById("password");

    if(pass.type === "password"){

        pass.type = "text";

    }else{

        pass.type = "password";

    }

}