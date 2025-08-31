document.addEventListener('DOMContentLoaded', function() {
    // Efek klik untuk tombol
    const buttons = document.querySelectorAll('.custom-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Cegah link langsung terbuka saat efek berjalan
            e.preventDefault();
            
            // Tambahkan class untuk animasi klik
            this.classList.add('clicked');
            
            // Buat efek ripple
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            // Posisi ripple
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            // Tambahkan ripple ke tombol
            this.appendChild(ripple);
            
            // Hapus efek setelah animasi selesai
            setTimeout(() => {
                ripple.remove();
                this.classList.remove('clicked');
                
                // Buka link setelah animasi selesai
                const href = this.getAttribute('href');
                if (href) {
                    window.open(href, '_blank');
                }
            }, 600);
        });
    });
});