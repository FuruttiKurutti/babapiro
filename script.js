// Gerekli HTML elemanlarını seçelim
const furkanButton = document.getElementById('furkan-option');
const messageDisplay = document.getElementById('message');

// Furkan butonunun şu anki boyutunu takip etmek için bir değişken
let currentScale = 1.0; 

function handleChoice(choice) {
    if (choice === 'furkan') {
        // FURKAN seçildiğinde
        
        // Mesajı göster
        messageDisplay.textContent = "HELAL OLSUN! Nasıl da bildin canım gardaşım! 😉";
        messageDisplay.style.color = '#28a745'; // Yeşil mesaj

        // Butonun boyutunu sıfırla (eğer büyüdüyse)
        currentScale = 1.0;
        furkanButton.style.transform = `scale(${currentScale})`;

    } else if (choice === 'gaye') {
        // GAYE seçildiğinde

        // Mesajı göster
        messageDisplay.textContent = "Yanlış cevap... Bir daha dene.";
        messageDisplay.style.color = '#dc3545'; // Kırmızı mesaj

        // Furkan butonunun boyutunu büyüt
        currentScale += 0.2; // Boyutu 0.2 oranında artır
        
        // CSS ile transform özelliğini kullanarak boyutu ayarla
        furkanButton.style.transform = `scale(${currentScale})`;
        
        // (İsteğe bağlı) Buton çok büyürse daha büyük bir font kullanabiliriz
        if (currentScale > 1.8) {
             furkanButton.style.fontSize = '24px';
        }
    }
}