const pilihan = ["gunting", "kertas", "batu"];
let skorPemain = 0;
let skorKomputer = 0;
let ronde = 1;
let totalRonde = 3;

while(ronde <= totalRonde){
    let inputUser = prompt(`====== Ronde ${ronde} ====== \n\n silahkan masukan salah satu dari : \n 1. gunting\n 2. batu\n 3. kertas\n\n gasss!!!`);

    if(inputUser === null){
        if(confirm(`apakah anda ingin berhenti bermain??`)){
            alert(`Terimakasih sudah bermain, see u next time`);
            break;
        }else{
            continue;
        }
    }

    inputUser = inputUser.toLowerCase().trim();

    if(!pilihan.includes(inputUser)){
        alert(`kamu hanya boleh memasukan gunting, batu, dan Kertas Tidak boleh memasukan ${inputUser}`);
        continue;
    }

    const inputKomputer = pilihan[Math.floor(Math.random()*3)];
    let hasil = '';
    let detailPertandingan = `kamu memilih : ${inputUser} komputer memilih ${inputKomputer}\n\n info Hasil : `

    if(inputKomputer === inputUser){
        hasil+= 'jawaban kamu dan komputer sama'
        detailPertandingan+= hasil;
    }else if((inputUser === "gunting" && inputKomputer === "kertas")|| (inputUser === "batu" && inputKomputer === "gunting") || (inputUser === "kertas" && inputKomputer === "batu")){
        hasil+=`Kamu menang atas Komputer`;
        detailPertandingan+= hasil;
        skorPemain++
    }else{
        hasil+=`kamu kalah atas komputer`;
        detailPertandingan+= hasil;
        skorKomputer++
    }

    alert(detailPertandingan);

    const rondeSekarang = totalRonde - ronde;

    if(skorPemain > skorKomputer + rondeSekarang){
        alert(`permainan berkahir karena pemain sudah unggul ${skorPemain} poin dari komputer`);
        break;
    }else if(skorKomputer > skorPemain + rondeSekarang){
        alert(`permainan berkahir karena komputer sudah unggul ${skorKomputer} poin dari pemain`);
        break;
    }

  ronde++
}

 let hasilAkhir = `
===============
  Hasil Akhir
===============

Skor Pemain : ${skorPemain}, 
Skor Komputer${skorKomputer}`;

if(skorKomputer > skorPemain){
    alert(hasilAkhir+=`Yaahh... kamu kalah atas komputer dengan skor komputer ${skorKomputer} : ${skorPemain},\n ayo coba lagi...`);
}else if(skorKomputer < skorPemain){
    alert(hasilAkhir+=`Selamat Kamu menang atas komputer dengan skor ${skorPemain} : ${skorKomputer}`);
}else{
    alert(hasilAkhir+=`Kamu dan Komputer Seri \n skor kamu ${skorPemain} dan skor komputer ${skorKomputer} \n Ayo coba lagi...`);
};

