document.addEventListener('DOMContentLoaded', function() {
    // Pricing toggle
    const toggle = document.getElementById('togglePricing');
    const prices = document.querySelectorAll('.price');
    toggle.addEventListener('change', function() {
        prices.forEach(price => {
            if (toggle.checked) {
                price.textContent = price.getAttribute('data-yearly') + '/year';
            } else {
                price.textContent = price.getAttribute('data-monthly') + '/month';
            }
        });
    });

    // Modal logic
    const modal = document.getElementById('modal');
    const modalPlanName = document.getElementById('modalPlanName');
    const closeModalBtn = document.getElementById('modalCloseBtn');
    const closeSpan = document.querySelector('.close');
    const chooseBtns = document.querySelectorAll('.choose-btn');
    chooseBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const card = btn.closest('.card');
            const planName = card.querySelector('h2').textContent;
            modalPlanName.textContent = `You selected the "${planName}" plan.`;
            modal.style.display = 'flex';
            document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        });
    });
    closeModalBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    closeSpan.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };

    // Scroll-to-top button
    const scrollBtn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
