document.addEventListener('DOMContentLoaded', function() {
    loadDashboardStats();
    loadReservations();
});

function loadDashboardStats() {
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const loyaltyMembers = JSON.parse(localStorage.getItem('loyalty_members') || '[]');
    const pageViews = JSON.parse(localStorage.getItem('page_views') || '[]');
    
    const stats = [
        { label: 'Total Reservations', value: reservations.length, icon: 'fa-calendar-check' },
        { label: 'Loyalty Members', value: loyaltyMembers.length, icon: 'fa-crown' },
        { label: 'Page Views (30d)', value: pageViews.length, icon: 'fa-eye' },
        { label: 'Today\'s Bookings', value: reservations.filter(r => r.date === new Date().toISOString().split('T')[0]).length, icon: 'fa-clock' }
    ];
    
    const container = document.getElementById('stats-grid');
    if (container) {
        container.innerHTML = stats.map(stat => `
            <div class="stat-card">
                <h3><i class="fas ${stat.icon}"></i> ${stat.label}</h3>
                <div class="stat-number">${stat.value}</div>
            </div>
        `).join('');
    }
}

function loadReservations() {
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const tbody = document.getElementById('reservations-body');
    
    if (tbody) {
        tbody.innerHTML = reservations.slice(-10).reverse().map(res => `
            <tr>
                <td>${res.name || 'Guest'}</td>
                <td>${res.date || 'N/A'}</td>
                <td>${res.time || 'N/A'}</td>
                <td>${res.guests || '2'}</td>
                <td><span class="status-${res.status === 'confirmed' ? 'confirmed' : 'pending'}">${res.status || 'pending'}</span></td>
            </tr>
        `).join('');
        
        if (reservations.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No reservations yet</td></tr>';
        }
    }
}