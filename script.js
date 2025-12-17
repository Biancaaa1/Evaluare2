let currentSlide = 0;
let slideInterval;

function startSlideshow() {
    // Selectăm toate imaginile din secțiunea de monitorizare
    const images = document.querySelectorAll('#container-imagini img');
    
    // Verificăm dacă slideshow-ul nu a pornit deja
    if (slideInterval) {
        alert("Slideshow-ul rulează deja!");
        return;
    }

    alert("Slideshow activat! Imaginile se vor schimba la fiecare 3 secunde.");

    // Ascundem toate imaginile în afară de prima
    for (let i = 1; i < images.length; i++) {
        images[i].style.display = 'none';
    }

    // Funcția care schimbă slide-urile
    slideInterval = setInterval(function() {
        images[currentSlide].style.display = 'none'; // Ascunde imaginea curentă
        
        currentSlide++; // Trecem la următoarea
        
        if (currentSlide >= images.length) {
            currentSlide = 0; // Resetăm la prima dacă am ajuns la final
        }
        
        images[currentSlide].style.display = 'block'; // Afișează imaginea nouă
    }, 3000); // 3000 milisecunde = 3 secunde
}