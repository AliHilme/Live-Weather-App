//"Ara" butonuna tıklandığında çalışacak bir addEventListener yaz.
document.getElementById("aramaButonu").addEventListener("click", async function() {
    //Tıklanınca, kullanıcının sehirInput kutusuna yazdığı değeri (value) alıp bir değişkene eşitle (Örn: arananSehir).
    let arananSehir = document.getElementById("sehirInput").value;
    //Eğer kullanıcı hiçbir şey yazmadan (boşken) butona basarsa ekrana alert("Lütfen bir şehir girin!") uyarısı verdir.
    if(arananSehir === ""){
        return alert("Lütfen bir şehir girin!"); 
    }
    // Motoru çalıştır!
    havaDurumuGetir(arananSehir);
});

async function havaDurumuGetir(sehir){
    //Uygulamamız çökmesin diye bir try / catch kalkanı aç.
    try{
        let cevap = await fetch(`https://wttr.in/${sehir}?format=j1`);
        let veri = await cevap.json();
        console.log(veri);
            
        //1. Verileri Değişkenlere Al:
        //Daha rahat kullanmak için yukarıdaki uzun yolları kısa değişkenlere ata. Örnek:
        let sicaklik = veri.current_condition[0].temp_C;
        let nem = veri.current_condition[0].humidity;
        let ruzgar = veri.current_condition[0].windspeedKmph;
        
        //2. Ekrana Yazdır (innerHTML ve Backtick Sihri):
        //HTML'deki havaEkrani kutusunu seç ve içine şu tasarımı gönder (Backtick   ` işaretlerini unutma!):
        document.getElementById("havaEkrani").innerHTML = `
            <h2>📍 ${sehir.toUpperCase()}</h2>
            <h1 style="font-size: 48px; margin: 10px 0;">${sicaklik}°C</h1>
            <p>💧 Nem: %${nem}</p>
            <p>💨 Rüzgar: ${ruzgar} km/s</p>

            <button onclick="favoriyeEkle('${sehir}')" style="margin-top:15px; background-color:#ffc107; color:black;">⭐ Favorilere Ekle</button>
        `;
    } catch(hata){
        alert("Hava durumu alınırken bir hata oluştu veya şehir bulunamadı!");
        console.log(hata)
    }
}
// Favorilere Ekleme Fonksiyonu
function favoriyeEkle(sehirAd){
    // 1. Kasadan "favoriSehirler" etiketli veriyi çek, yoksa boş dizi [] ver.
    let favoriler = JSON.parse(localStorage.getItem("favoriSehirler")) || [];

    // 2. Yeni şehri bu dizinin içine fırlat (Ekle)
    favoriler.push(sehirAd);

    // 3. Güncellenmiş diziyi presle ve aynı etiketle ("favoriSehirler") kasaya kilitler.
    localStorage.setItem("favoriSehirler", JSON.stringify(favoriler));// BURAYI SEN DOLDUR (setItem ve stringify kullan)
    // 4. Kullanıcıya bilgi ver
    alert(sehirAd.toUpperCase() + " favorilere eklendi! ⭐");

    //sayfanın yenilenmesini beklemeden butonlar anında ekranda belirsin (Tam bir profesyonel dokunuşu!).
    favorileriEkranaBas();
}

function favorileriEkranaBas() {
    // 1. Kasadan "favoriSehirler" listesini çek (Yoksa boş dizi ver)
    let favoriler = JSON.parse(localStorage.getItem("favoriSehirler")) || [];

    // 2. Map makinesiyle diziyi dön. Her şehir için bir HTML butonu tasarla. 
    // Öğrendiğin gibi .join("") ile birleştir!
    let htmlTasarimi = favoriler.map(sehir => {
        return `<button onclick="havaDurumuGetir('${sehir}')" style="margin:5px; background-color:#28a745; color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer;">${sehir}</button>`;
    }).join("");

    // 3. Çıkan bu dev HTML metnini, yukarıda HTML'de açtığımız "favoriKutusu" içine gönder.
    document.getElementById("favoriKutusu").innerHTML = htmlTasarimi;
}

// Sayfa ilk açıldığında bu fonksiyon bir kere çalışsın ki eski favoriler hemen görünsün:
favorileriEkranaBas();