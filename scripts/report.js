document.addEventListener('DOMContentLoaded', function() {
    const rows = document.querySelectorAll('.report-table tbody tr');
    
    rows.forEach(row => {
        row.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });
});
