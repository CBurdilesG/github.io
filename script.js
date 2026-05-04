document.addEventListener('DOMContentLoaded', () => {
    const jobInput = document.getElementById('search-job');
    const locationInput = document.getElementById('search-location');
    const searchBtn = document.getElementById('search-btn');
    const jobCards = document.querySelectorAll('.job-card');

    function filterJobs() {
        const jobQuery = jobInput.value.toLowerCase();
        const locationQuery = locationInput.value.toLowerCase();

        jobCards.forEach(card => {
            // Extraemos el texto del título, empresa y ubicación de cada tarjeta
            const title = card.querySelector('h3').innerText.toLowerCase();
            const company = card.querySelector('.company').innerText.toLowerCase();
            const location = card.querySelector('.location').innerText.toLowerCase();

            // Verificamos si coinciden con lo que escribió el usuario
            const matchesJob = title.includes(jobQuery) || company.includes(jobQuery);
            const matchesLocation = location.includes(locationQuery);

            if (matchesJob && matchesLocation) {
                card.style.display = "block"; // Mostrar
            } else {
                card.style.display = "none";  // Ocultar
            }
        });
    }

    // Ejecutar al hacer clic en el botón
    searchBtn.addEventListener('click', filterJobs);

    // Opcional: Ejecutar mientras el usuario escribe
    jobInput.addEventListener('keyup', filterJobs);
    locationInput.addEventListener('keyup', filterJobs);
});