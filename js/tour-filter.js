export function initTourFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const tourCards = document.querySelectorAll('.tour-card');

    if (filterButtons.length === 0 || tourCards.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Xóa class active của nút cũ, thêm cho nút vừa bấm
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 2. Lấy giá trị bộ lọc (all, nam, trung, bac)
            const filterValue = button.getAttribute('data-filter');

            // 3. Duyệt qua từng thẻ tour để ẩn/hiện
            tourCards.forEach(card => {
                const cardRegion = card.getAttribute('data-region');

                if (filterValue === 'all' || cardRegion === filterValue) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}