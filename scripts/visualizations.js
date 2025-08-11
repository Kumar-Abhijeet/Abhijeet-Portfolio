// Advanced Data Visualizations and Interactive Tools
class DataVisualizationManager {
    constructor() {
        this.charts = {};
        this.data = this.generateSampleData();
        this.init();
    }

    init() {
        this.createSalesChart();
        this.createSegmentationChart();
        this.createRegionalChart();
        this.createRealtimeChart();
        this.initInteractiveTools();
        this.startRealtimeUpdates();
    }

    generateSampleData() {
        return {
            sales: {
                monthly: [120000, 135000, 148000, 162000, 155000, 175000, 168000, 185000, 192000, 205000, 198000, 220000],
                quarterly: [403000, 480000, 545000, 623000],
                yearly: [1800000, 2050000, 2400000, 2850000]
            },
            segmentation: [35, 45, 20],
            regional: {
                regions: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune'],
                revenue: [850000, 720000, 680000, 520000, 450000, 380000]
            },
            realtime: []
        };
    }

    createSalesChart() {
        const ctx = document.getElementById('salesChart');
        if (!ctx) return;

        this.charts.sales = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Sales (₹)',
                    data: this.data.sales.monthly,
                    borderColor: 'rgb(102, 126, 234)',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: 'rgb(102, 126, 234)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: 'rgb(102, 126, 234)',
                        borderWidth: 1,
                        callbacks: {
                            label: function(context) {
                                return '₹' + context.parsed.y.toLocaleString();
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                return '₹' + (value / 1000) + 'K';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    createSegmentationChart() {
        const ctx = document.getElementById('segmentationChart');
        if (!ctx) return;

        this.charts.segmentation = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['High Value', 'Regular', 'Occasional'],
                datasets: [{
                    data: this.data.segmentation,
                    backgroundColor: [
                        'rgb(102, 126, 234)',
                        'rgb(118, 75, 162)',
                        'rgb(240, 147, 251)'
                    ],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                },
                cutout: '60%',
                animation: {
                    animateScale: true,
                    duration: 2000
                }
            }
        });
    }

    createRegionalChart() {
        const ctx = document.getElementById('regionalChart');
        if (!ctx) return;

        this.charts.regional = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.data.regional.regions,
                datasets: [{
                    label: 'Revenue',
                    data: this.data.regional.revenue,
                    backgroundColor: [
                        'rgba(102, 126, 234, 0.8)',
                        'rgba(118, 75, 162, 0.8)',
                        'rgba(240, 147, 251, 0.8)',
                        'rgba(79, 172, 254, 0.8)',
                        'rgba(245, 87, 108, 0.8)',
                        'rgba(168, 237, 234, 0.8)'
                    ],
                    borderColor: [
                        'rgb(102, 126, 234)',
                        'rgb(118, 75, 162)',
                        'rgb(240, 147, 251)',
                        'rgb(79, 172, 254)',
                        'rgb(245, 87, 108)',
                        'rgb(168, 237, 234)'
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        callbacks: {
                            label: function(context) {
                                return '₹' + (context.parsed.y / 1000) + 'K';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                return '₹' + (value / 1000) + 'K';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    delay: (context) => context.dataIndex * 200,
                    duration: 1500
                }
            }
        });
    }

    createRealtimeChart() {
        const ctx = document.getElementById('realtimeChart');
        if (!ctx) return;

        // Generate initial data
        const now = new Date();
        for (let i = 29; i >= 0; i--) {
            this.data.realtime.push({
                time: new Date(now.getTime() - i * 2000),
                value: Math.floor(Math.random() * 50) + 200
            });
        }

        this.charts.realtime = new Chart(ctx, {
            type: 'line',
            data: {
                datasets: [{
                    label: 'Active Users',
                    data: this.data.realtime.map(point => ({
                        x: point.time,
                        y: point.value
                    })),
                    borderColor: 'rgb(79, 172, 254)',
                    backgroundColor: 'rgba(79, 172, 254, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        type: 'time',
                        time: {
                            unit: 'second',
                            displayFormats: {
                                second: 'HH:mm:ss'
                            }
                        },
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    }
                },
                animation: false
            }
        });
    }

    updateSalesChart(period) {
        const chart = this.charts.sales;
        if (!chart) return;

        let newData, newLabels;
        
        switch (period) {
            case 'quarterly':
                newData = this.data.sales.quarterly;
                newLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
                break;
            case 'yearly':
                newData = this.data.sales.yearly;
                newLabels = ['2021', '2022', '2023', '2024'];
                break;
            default:
                newData = this.data.sales.monthly;
                newLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        }

        chart.data.labels = newLabels;
        chart.data.datasets[0].data = newData;
        chart.update('active');

        // Update button states
        document.querySelectorAll('.chart-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
    }

    startRealtimeUpdates() {
        setInterval(() => {
            const chart = this.charts.realtime;
            if (!chart) return;

            // Add new data point
            const newPoint = {
                time: new Date(),
                value: Math.floor(Math.random() * 50) + 200
            };

            this.data.realtime.push(newPoint);
            
            // Keep only last 30 points
            if (this.data.realtime.length > 30) {
                this.data.realtime.shift();
            }

            // Update chart
            chart.data.datasets[0].data = this.data.realtime.map(point => ({
                x: point.time,
                y: point.value
            }));

            chart.update('none');

            // Update live stats
            document.getElementById('liveUsers').textContent = newPoint.value;
        }, 2000);
    }

    initInteractiveTools() {
        // Initialize ROI Calculator
        this.calculateROI();
        
        // Initialize CSV uploader
        this.initCSVUploader();
    }

    calculateROI() {
        const investment = parseFloat(document.getElementById('investment')?.value) || 100000;
        const returns = parseFloat(document.getElementById('returns')?.value) || 150000;
        
        const roi = ((returns - investment) / investment) * 100;
        const resultElement = document.getElementById('roiResult');
        
        if (resultElement) {
            resultElement.textContent = roi.toFixed(1) + '%';
            resultElement.className = 'result-value ' + (roi >= 0 ? 'positive' : 'negative');
        }
    }

    initCSVUploader() {
        const uploadInput = document.getElementById('csvUpload');
        if (!uploadInput) return;

        uploadInput.addEventListener('change', (event) => {
            this.previewCSV(event);
        });
    }

    previewCSV(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const csv = e.target.result;
            const lines = csv.split('\n').filter(line => line.trim());
            const headers = lines[0].split(',');
            const data = lines.slice(1, 6).map(line => line.split(','));

            const previewDiv = document.getElementById('csvPreview');
            const tableDiv = document.getElementById('previewTable');
            const rowCountSpan = document.getElementById('rowCount');

            if (previewDiv && tableDiv && rowCountSpan) {
                previewDiv.classList.remove('hidden');
                rowCountSpan.textContent = `${lines.length - 1} rows`;

                let tableHTML = '<table><thead><tr>';
                headers.forEach(header => {
                    tableHTML += `<th>${header.trim()}</th>`;
                });
                tableHTML += '</tr></thead><tbody>';

                data.forEach(row => {
                    tableHTML += '<tr>';
                    row.forEach(cell => {
                        tableHTML += `<td>${cell.trim()}</td>`;
                    });
                    tableHTML += '</tr>';
                });
                
                if (data.length < lines.length - 1) {
                    tableHTML += '<tr><td colspan="' + headers.length + '" class="more-data">... and ' + (lines.length - 1 - data.length) + ' more rows</td></tr>';
                }
                
                tableHTML += '</tbody></table>';
                tableDiv.innerHTML = tableHTML;
            }
        };
        reader.readAsText(file);
    }
}

// Global functions for chart interactions
window.updateSalesChart = function(period) {
    if (window.dataVizManager) {
        window.dataVizManager.updateSalesChart(period);
    }
};

window.calculateROI = function() {
    if (window.dataVizManager) {
        window.dataVizManager.calculateROI();
    }
};

window.previewCSV = function(event) {
    if (window.dataVizManager) {
        window.dataVizManager.previewCSV(event);
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit to ensure Chart.js is loaded
    setTimeout(() => {
        window.dataVizManager = new DataVisualizationManager();
    }, 500);
});
