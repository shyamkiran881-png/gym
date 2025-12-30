const chart = new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Cardio', 'Strength', 'Flexibility'],
        datasets: [{
            data: [cardio, strength, flexibility],
            backgroundColor: ['#FFD700','#C0C0C0','#888888'],
            borderColor: '#121212',
            borderWidth: 4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true, // keeps chart proportional
        plugins: {
            legend: {
                labels: {
                    color: '#FFD700',
                    font: { size: 12} // smaller font for legend
                }
            }
        }
    }
});
