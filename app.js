// UST10 Yield Plot Application
// Fetches and displays US Treasury 10-Year Bond Yield data

class YieldPlot {
    constructor() {
        this.chart = null;
        this.currentData = [];
        this.fredApiKey = 'YOUR_FRED_API_KEY'; // Replace with actual API key from https://fred.stlouisfed.org/docs/api/api_key.html
        this.seriesId = 'DGS10'; // 10-Year Treasury Constant Maturity Rate

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadData();
    }

    setupEventListeners() {
        document.getElementById('timeRange').addEventListener('change', () => {
            this.loadData();
        });

        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.loadData();
        });
    }

    getDateRange() {
        const today = new Date();
        const timeRange = document.getElementById('timeRange').value;

        if (timeRange === 'all') {
            // FRED data starts from 1962-01-02
            return {
                start: '1962-01-02',
                end: this.formatDate(today)
            };
        }

        const days = parseInt(timeRange);
        const startDate = new Date(today);
        startDate.setDate(startDate.getDate() - days);

        return {
            start: this.formatDate(startDate),
            end: this.formatDate(today)
        };
    }

    formatDate(date) {
        return date.toISOString().split('T')[0];
    }

    async loadData() {
        const refreshBtn = document.getElementById('refreshBtn');
        const errorDiv = document.getElementById('errorMessage');

        refreshBtn.disabled = true;
        errorDiv.innerHTML = '';

        try {
            // Show loading state
            if (this.chart) {
                this.chart.destroy();
            }
            document.querySelector('.chart-container').innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading yield data...</p></div>';

            const data = await this.fetchYieldData();

            // Restore canvas
            document.querySelector('.chart-container').innerHTML = '<canvas id="yieldChart"></canvas>';

            this.currentData = data;
            this.renderChart(data);
            this.updateStats(data);
        } catch (error) {
            console.error('Error loading data:', error);
            errorDiv.innerHTML = `<div class="error">Error loading data: ${error.message}. Using sample data for demonstration.</div>`;

            // Use sample data as fallback
            const sampleData = this.generateSampleData();
            document.querySelector('.chart-container').innerHTML = '<canvas id="yieldChart"></canvas>';
            this.currentData = sampleData;
            this.renderChart(sampleData);
            this.updateStats(sampleData);
        } finally {
            refreshBtn.disabled = false;
        }
    }

    async fetchYieldData() {
        const { start, end } = this.getDateRange();

        // Try to fetch from FRED API
        if (this.fredApiKey && this.fredApiKey !== 'YOUR_FRED_API_KEY') {
            const url = `https://api.stlouisfed.org/fred/series/observations?series_id=${this.seriesId}&api_key=${this.fredApiKey}&file_type=json&observation_start=${start}&observation_end=${end}`;

            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('Failed to fetch from FRED API');
            }

            const result = await response.json();
            return result.observations
                .filter(obs => obs.value !== '.')
                .map(obs => ({
                    date: obs.date,
                    value: parseFloat(obs.value)
                }));
        } else {
            // Use sample data for demonstration
            return this.generateSampleData();
        }
    }

    generateSampleData() {
        // Generate realistic sample data based on recent UST10 trends
        const { start, end } = this.getDateRange();
        const startDate = new Date(start);
        const endDate = new Date(end);
        const data = [];

        // Base yield around 4.5% with realistic fluctuations
        let currentYield = 3.8;
        const trend = 0.0001; // Slight upward trend

        for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 1)) {
            // Skip weekends
            if (date.getDay() === 0 || date.getDay() === 6) continue;

            // Add some realistic volatility
            const volatility = (Math.random() - 0.5) * 0.15;
            const meanReversion = (4.5 - currentYield) * 0.02;
            currentYield = currentYield + trend + volatility + meanReversion;

            // Keep within realistic bounds
            currentYield = Math.max(2.5, Math.min(5.5, currentYield));

            data.push({
                date: this.formatDate(new Date(date)),
                value: parseFloat(currentYield.toFixed(2))
            });
        }

        return data;
    }

    renderChart(data) {
        const ctx = document.getElementById('yieldChart').getContext('2d');

        // Prepare data for Chart.js
        const labels = data.map(d => d.date);
        const values = data.map(d => d.value);

        // Determine point radius based on data density
        const pointRadius = data.length > 365 ? 0 : data.length > 90 ? 1 : 2;

        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'UST 10-Year Yield (%)',
                    data: values,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: pointRadius,
                    pointHoverRadius: 6,
                    pointBackgroundColor: '#667eea',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverBackgroundColor: '#764ba2',
                    pointHoverBorderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: {
                                size: 14,
                                weight: 'bold'
                            },
                            padding: 20,
                            color: '#2d3748'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleFont: {
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 13
                        },
                        padding: 12,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                return `Yield: ${context.parsed.y.toFixed(2)}%`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Date',
                            font: {
                                size: 14,
                                weight: 'bold'
                            },
                            color: '#2d3748'
                        },
                        ticks: {
                            maxTicksLimit: 12,
                            color: '#4a5568',
                            font: {
                                size: 11
                            }
                        },
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Yield (%)',
                            font: {
                                size: 14,
                                weight: 'bold'
                            },
                            color: '#2d3748'
                        },
                        ticks: {
                            color: '#4a5568',
                            font: {
                                size: 11
                            },
                            callback: function(value) {
                                return value.toFixed(2) + '%';
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    }
                }
            }
        });
    }

    updateStats(data) {
        const values = data.map(d => d.value);
        const current = values[values.length - 1];
        const high = Math.max(...values);
        const low = Math.min(...values);
        const average = values.reduce((a, b) => a + b, 0) / values.length;
        const change = values.length > 1 ? current - values[0] : 0;
        const changePercent = values.length > 1 ? (change / values[0]) * 100 : 0;

        const statsHtml = `
            <div class="stat-card">
                <div class="stat-label">Current Yield</div>
                <div class="stat-value">${current.toFixed(2)}%</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Period High</div>
                <div class="stat-value">${high.toFixed(2)}%</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Period Low</div>
                <div class="stat-value">${low.toFixed(2)}%</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Average</div>
                <div class="stat-value">${average.toFixed(2)}%</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Change</div>
                <div class="stat-value">${change >= 0 ? '+' : ''}${change.toFixed(2)}%</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Change %</div>
                <div class="stat-value">${changePercent >= 0 ? '+' : ''}${changePercent.toFixed(2)}%</div>
            </div>
        `;

        document.getElementById('stats').innerHTML = statsHtml;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new YieldPlot();
});
