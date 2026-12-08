
// 1. Unli harflarni sanash
let ism = "Abdulloh Buxoriy";
let unli = "aeiou";
let sanoq = 0;

for (let i = 0; i < ism.length; i++) {
    if (unli.includes(ism[i].toLowerCase())) {
        sanoq++;
    }
}
console.log("Unli harflar:", sanoq);


// 2. Undosh harflarni sanash
let matn2 = "Dasturlash kelajak kasbi";
let unlilar2 = "aeiou";
let undosh = 0;

for (let i = 0; i < matn2.length; i++) {
    let harf = matn2[i].toLowerCase();

    if (harf !== " " && !unlilar2.includes(harf)) {
        if (harf >= "a" && harf <= "z") {
            undosh++;
        }
    }
}
console.log("Undosh harflar:", undosh);


// 3. Bo'sh joylarni tozalash va katta harfga o'tkazish
let matn3 = " salom dunyo ";
console.log(matn3.trim().toUpperCase());


// 4. Kichik "a" harfi sonini topish
let matn4 = "JavaScript dasturlash tili";
let son4 = 0;

for (let i = 0; i < matn4.length; i++) {
    if (matn4.charAt(i) === "a") {
        son4++;
    }
}
console.log("a harfi:", son4);


// 5. Veb-manzil xavfsizligini tekshirish
let sayt = "https://najottalim.uz";

if (sayt.startsWith("https://") && sayt.endsWith(".uz")) {
    console.log("Xavfsiz uz sayt");
} else {
    console.log("Boshqa manzil");
}


// 6. So'zni almashtirish va kesib olish
let matn6 = "Men Python organaman";
let yangi6 = matn6.replace("Python", "JavaScript");
let index6 = yangi6.indexOf("JavaScript");
let natija6 = yangi6.slice(index6, index6 + 10);

console.log(natija6);


// 7. Har bir belgini indeksi bilan chiqarish
let soz7 = "Frontend";

for (let i = 0; i < soz7.length; i++) {
    console.log(i + ": " + soz7[i]);
}


// 8. Birinchi va oxirgi indeks yig'indisi
let matn8 = "assalom alaykum ustoz";
let birinchi = matn8.indexOf("a");
let oxirgi = matn8.lastIndexOf("a");

console.log("Birinchi indeks:", birinchi);
console.log("Oxirgi indeks:", oxirgi);
console.log("Yig'indi:", birinchi + oxirgi);


// 9. Matnni takrorlash va birlashtirish
let soz9 = "Ha! ";
let takror = soz9.repeat(3);
let natija9 = takror.concat("Ketdik!");

console.log(natija9);


// 10. Bo'sh joylarsiz yangi matn yasash
let matn10 = "Salom bolalar yaxshimisiz";
let yangi10 = "";

for (let i = 0; i < matn10.length; i++) {
    if (matn10[i] !== " ") {
        yangi10 += matn10[i];
    }
}
console.log(yangi10);


// 11. Mantiqiy qiymatni matnga o'tkazish
let kirishRuxsati = false;
let matn11 = kirishRuxsati.toString();

if (matn11.length > 5) {
    console.log("5 ta belgidan katta");
} else {
    console.log("5 ta belgidan kichik yoki teng");
}


// 12. Matnni teskari tartibda chiqarish
let soz12 = "JavaScript";
let teskari = "";

for (let i = soz12.length - 1; i >= 0; i--) {
    teskari += soz12[i];
}
console.log(teskari);


// 13. Telefon raqami formatini tekshirish
let tel = "+998901234567";

if (tel.startsWith("+998") && tel.length === 13) {
    console.log("O‘zbekiston raqami");
} else {
    console.log("Noto‘g‘ri format");
}


// 14. Email manzilini tekshirish
let email = " AliValiyev@Gmail.Com ";
let yangiEmail = email.trim().toLowerCase();

if (yangiEmail.includes("@")) {
    console.log("Email:", yangiEmail);
    console.log("@ belgisi mavjud");
} else {
    console.log("@ belgisi mavjud emas");
}


// 15. Taqiqlangan so'zni yashirish
let matn15 = "Bu juda yomon kun bo‘ldi";

if (matn15.includes("yomon")) {
    matn15 = matn15.replace("yomon", "*****");
}
console.log(matn15);


// 16. Juft indeksdagi harflarni ajratish
let soz16 = "Kompyuter";
let yangi16 = "";

for (let i = 0; i < soz16.length; i += 2) {
    yangi16 += soz16[i];
}
console.log(yangi16);


// 17. Matndagi raqamlarni sanash
let matn17 = "Mening yoshim 18 da, 2008-yilda tug‘ilganman";
let raqamlar = "0123456789";
let son17 = 0;

for (let i = 0; i < matn17.length; i++) {
    if (raqamlar.includes(matn17[i])) {
        son17++;
    }
}
console.log("Raqamlar soni:", son17);


// 18. Karta raqamini maskalash
let karta = "8600123456789012";
let oxirgi4 = karta.slice(-4);
let maska = "*".repeat(12) + oxirgi4;

console.log(maska);


// 19. So'zlar sonini aniqlash
let matn19 = " Bugun havo juda ham chiroyli ";
let tozalangan = matn19.trim();
let sozlar = 1;

for (let i = 0; i < tozalangan.length; i++) {
    if (tozalangan[i] === " ") {
        sozlar++;
    }
}
console.log("So'zlar soni:", sozlar);


// 20. Ism va familiyadan bosh harflarni olish
let toliqIsm = "Alisher Navoiy";
let boshHarf1 = toliqIsm.charAt(0);
let boshJoy = toliqIsm.indexOf(" ");
let boshHarf2 = toliqIsm.charAt(boshJoy + 1);

console.log(boshHarf1 + "." + boshHarf2 + ".");
