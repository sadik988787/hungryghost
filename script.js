document.addEventListener('DOMContentLoaded', () => {
    // Navigation Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        } else {
            header.style.padding = '20px 0';
            header.style.boxShadow = 'none';
        }
    });

    // Menu Tabs Interactivity
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuItems = document.getElementById('menu-items');

    const menuData = {
        starters: [
            { name: "Crispy Ghost Tempura", desc: "Lightly battered seasonal vegetables with a spicy dipping sauce.", price: "£8.50" },
            { name: "Spicy Tuna Tartare", desc: "Fresh tuna with avocado, lime, and wonton crisps.", price: "£12.00" }
        ],
        mains: [
            { name: "Hungry Ghost Burger", desc: "Premium beef, ghost pepper cheese, caramelized onions in a brioche bun.", price: "£16.50" },
            { name: "Spectral Salmon", desc: "Pan-seared salmon with lemon herb crust and seasonal greens.", price: "£19.00" }
        ],
        specials: [
            { name: "Chef's Signature Fusion", desc: "A seasonal surprise combining local ingredients with exotic spices.", price: "£24.00" },
            { name: "Truffle Haunt Risotto", desc: "Creamy arborio rice with black truffle and woodland mushrooms.", price: "£21.00" }
        ],
        desserts: [
            { name: "Midnight Mousse", desc: "Dark chocolate mousse with a berry coulis heart.", price: "£8.00" },
            { name: "Haunted Cheesecake", desc: "Vanilla bean cheesecake with an edible gold leaf finish.", price: "£9.00" }
        ]
    };

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-category');
            
            // Remove active classes
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update content
            renderMenu(category);
        });
    });

    function renderMenu(category) {
        const items = menuData[category];
        let html = `<div class="menu-grid active">`;
        
        items.forEach(item => {
            html += `
                <div class="menu-item-card fade-in">
                    <div class="menu-item-info">
                        <h3>${item.name}</h3>
                        <p>${item.desc}</p>
                        <span class="price">${item.price}</span>
                    </div>
                </div>
            `;
        });
        
        html += `</div>`;
        menuItems.innerHTML = html;
    }

    // Booking Form Submission
    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(bookingForm);
        const bookingDetails = Object.fromEntries(formData.entries());
        
        console.log('Booking Received:', bookingDetails);
        
        // Simple success feedback
        const submitBtn = bookingForm.querySelector('button');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Booking Sent!';
        submitBtn.style.backgroundColor = '#2ecc71';
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.backgroundColor = '';
            bookingForm.reset();
        }, 3000);
        
        alert(`Thank you, ${bookingDetails.name}! Your reservation for ${bookingDetails.guests} on ${bookingDetails.date} has been received.`);
    });

    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenu.classList.toggle('is-active');
    });
});
