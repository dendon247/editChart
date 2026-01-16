// Existing chart variable
let myChart;

// New: Listen for file uploads
document.getElementById('csvFile').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        // Split by comma and remove whitespace
        const values = text.split(',').map(val => val.trim());

        // Get the 5 input boxes
        const inputs = document.querySelectorAll('.val-input');
        
        // Fill boxes with file data (up to 5)
        inputs.forEach((input, index) => {
            if (values[index] !== undefined) {
                input.value = values[index];
            }
        });

        // Automatically update the chart after loading
        updateApp();
    };
    reader.readAsText(file);
});

// The updateApp function remains the same as before
function updateApp() {
    const inputs = document.querySelectorAll('.val-input');
    const values = Array.from(inputs).map(input => parseFloat(input.value) || 0);

    const sum = values.reduce((a, b) => a + b, 0);
    document.getElementById('total-sum').innerText = sum;

    const ctx = document.getElementById('myChart').getContext('2d');
    if (myChart) { myChart.destroy(); }

    myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['In 1', 'In 2', 'In 3', 'In 4', 'In 5'],
            datasets: [{
                label: 'Input Values',
                data: values,
                backgroundColor: '#007bff',
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true } }
        }
    });
}

updateApp();