
document.addEventListener('DOMContentLoaded', function() {
    // Initialize feather icons (footer icons are now in the HTML)
    feather.replace({
        'aria-hidden': 'true'
    });
    
    // Reinitialize feather icons for dynamically added content
    setTimeout(() => {
        feather.replace();
    }, 100);
    
    // Additional reinitialization to ensure all icons are loaded
    setTimeout(() => {
        feather.replace();
    }, 500);
    
    // Final reinitialization for any remaining icons
    setTimeout(() => {
        feather.replace();
    }, 1000);
    // Mock event data - in a real app, this would come from an API
    const mockEvents = [
        {
            id: 1,
            title: "Koncert lokální kapely",
            date: "15. června 2023",
            time: "18:00",
            description: "Přijďte si poslechnout skvělou místní kapelu, která zahraje mix vlastní tvorby a coverů.",
            image: "http://static.photos/music/640x360/1",
            link: "#",
            category: "Koncert",
            price: "150 Kč"
        },
        {
            id: 2,
            title: "Přednáška o startupu",
            date: "20. června 2023",
            time: "16:00",
            description: "Zkušený podnikatel Petr Novák bude vyprávět o své cestě od nápadu k úspěšnému startupu.",
            image: "http://static.photos/workspace/640x360/2",
            link: "#",
            category: "Přednáška",
            price: "Zdarma"
        },
        {
            id: 3,
            title: "Degustace piv",
            date: "25. června 2023",
            time: "19:00",
            description: "Speciální ochutnávka českých a zahraničních piv s odborným výkladem.",
            image: "http://static.photos/food/640x360/3",
            link: "#",
            category: "Degustace",
            price: "250 Kč"
        },
        {
            id: 4,
            title: "Studentský večírek",
            date: "30. června 2023",
            time: "20:00",
            description: "Tradiční studentský večírek s DJ a speciálními drinky za studentské ceny.",
            image: "http://static.photos/people/640x360/4",
            link: "#",
            category: "Party",
            price: "100 Kč"
        },
        {
            id: 5,
            title: "Literární večer",
            date: "5. července 2023",
            time: "17:30",
            description: "Čtení z nové knihy místního autora následované diskusí.",
            image: "http://static.photos/workspace/640x360/5",
            link: "#",
            category: "Literatura",
            price: "Zdarma"
        },
        {
            id: 6,
            title: "Workshop baristů",
            date: "10. července 2023",
            time: "14:00",
            description: "Naučte se připravovat dokonalou kávu pod vedením profesionálních baristů.",
            image: "http://static.photos/food/640x360/6",
            link: "#",
            category: "Workshop",
            price: "350 Kč"
        }
    ];
// Function to render event cards
    function renderEventCards() {
        const eventsContainer = document.querySelector('#events .grid');
        
        mockEvents.forEach(event => {
            const eventCard = document.createElement('div');
            eventCard.className = 'event-card bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl group border border-gray-100';
            eventCard.innerHTML = `
                <div class="relative">
                    <img src="${event.image}" 
                         srcset="${event.image.replace('640x360', '320x180')} 320w,
                                 ${event.image} 640w,
                                 ${event.image.replace('640x360', '960x540')} 960w,
                                 ${event.image.replace('640x360', '1200x675')} 1200w"
                         sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                         alt="${event.title}" 
                         class="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                         loading="lazy">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                        ${event.category}
                    </div>
                </div>
                <div class="p-6">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors duration-300">${event.title}</h3>
                        <span class="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full font-medium">${event.time}</span>
                    </div>
                    <div class="flex items-center text-gray-500 text-sm mb-3">
                        <i data-feather="calendar" class="w-4 h-4 mr-1"></i>
                        <span>${event.date}</span>
                    </div>
                    <p class="text-gray-600 mb-4 line-clamp-2">${event.description}</p>
                    <div class="flex justify-between items-center pt-4 border-t border-gray-100">
                        <span class="font-bold text-gray-900">${event.price}</span>
                        <a href="${event.link}" class="inline-flex items-center text-primary font-semibold group-hover:text-secondary transition-colors duration-300">
                            Více info
                            <i data-feather="arrow-right" class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"></i>
                        </a>
                    </div>
                </div>
            `;
eventsContainer.appendChild(eventCard);
        });
    }
    
    // Call the function to render events
    renderEventCards();
});