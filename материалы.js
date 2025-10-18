// Фильтрация материалов
        const filterBtns = document.querySelectorAll('.filter-btn');
        const materialCards = document.querySelectorAll('.material-card');
        const yearFilter = document.getElementById('year-filter');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Удаляем активный класс у всех кнопок
                filterBtns.forEach(b => b.classList.remove('active'));
                // Добавляем активный класс текущей кнопке
                btn.classList.add('active');
                
                const filterValue = btn.dataset.filter;
                filterMaterials(filterValue, yearFilter.value);
            });
        });

        yearFilter.addEventListener('change', () => {
            const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
            filterMaterials(activeFilter, yearFilter.value);
        });

        function filterMaterials(category, year) {
            materialCards.forEach(card => {
                const cardCategory = card.dataset.category;
                const cardYear = card.dataset.year;
                
                const categoryMatch = category === 'all' || cardCategory === category;
                const yearMatch = year === 'all' || cardYear === year;
                
                if (categoryMatch && yearMatch) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        // Кнопка "Наверх"
        window.addEventListener('scroll', function() {
            const backBtn = document.getElementById('backBtn');
            if (window.scrollY > 300) {
                backBtn.classList.add('visible');
            } else {
                backBtn.classList.remove('visible');
            }
        });

        document.getElementById('backBtn').addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });