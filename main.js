// OptionsFlow Pro - Main JavaScript File

// Global variables
let marketChart;
let optionsFlowData = [];
let watchlistData = [];
let alertsData = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeHeroText();
    initializeMarketChart();
    initializeOptionsFlow();
    initializeWatchlist();
    initializeAlerts();
    initializeSignalGenerator();
    initializeScrollAnimations();
    startRealTimeUpdates();
});

// Hero text animation
function initializeHeroText() {
    const heroText = new Typed('#hero-text', {
        strings: [
            'Advanced Options Intelligence',
            'Real-Time Market Analysis', 
            'Professional Trading Tools',
            'Smart Risk Management'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Market chart initialization
function initializeMarketChart() {
    const chartDom = document.getElementById('market-chart');
    marketChart = echarts.init(chartDom, 'dark');
    
    // Sample market data
    const dates = [];
    const prices = [];
    const volumes = [];
    
    // Generate sample data for the last 30 days
    const now = new Date();
    for (let i = 30; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        dates.push(date.toISOString().split('T')[0]);
        prices.push(440 + Math.random() * 20 - 10);
        volumes.push(Math.floor(Math.random() * 1000000) + 500000);
    }
    
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross'
            }
        },
        legend: {
            data: ['Price', 'Volume'],
            textStyle: {
                color: '#ffffff'
            }
        },
        xAxis: {
            type: 'category',
            data: dates,
            axisLine: {
                lineStyle: {
                    color: '#7f8c8d'
                }
            }
        },
        yAxis: [
            {
                type: 'value',
                name: 'Price',
                position: 'left',
                axisLine: {
                    lineStyle: {
                        color: '#4a90e2'
                    }
                }
            },
            {
                type: 'value',
                name: 'Volume',
                position: 'right',
                axisLine: {
                    lineStyle: {
                        color: '#27ae60'
                    }
                }
            }
        ],
        series: [
            {
                name: 'Price',
                type: 'line',
                data: prices,
                smooth: true,
                lineStyle: {
                    color: '#4a90e2',
                    width: 2
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(74, 144, 226, 0.3)' },
                            { offset: 1, color: 'rgba(74, 144, 226, 0.1)' }
                        ]
                    }
                }
            },
            {
                name: 'Volume',
                type: 'bar',
                yAxisIndex: 1,
                data: volumes,
                itemStyle: {
                    color: 'rgba(39, 174, 96, 0.6)'
                }
            }
        ]
    };
    
    marketChart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', function() {
        marketChart.resize();
    });
}

// Options flow data and initialization
function initializeOptionsFlow() {
    // Generate sample unusual options activity
    optionsFlowData = [
        {
            symbol: 'TSLA',
            type: 'CALL',
            strike: 250,
            expiration: '2025-12-12',
            volume: 15420,
            avgVolume: 2340,
            premium: 2450000,
            sentiment: 'bullish',
            time: '14:32:15',
            type_detail: 'SWEEP'
        },
        {
            symbol: 'AAPL',
            type: 'PUT',
            strike: 190,
            expiration: '2025-12-19',
            volume: 8900,
            avgVolume: 1200,
            premium: 1890000,
            sentiment: 'bearish',
            time: '14:28:42',
            type_detail: 'BLOCK'
        },
        {
            symbol: 'NVDA',
            type: 'CALL',
            strike: 500,
            expiration: '2025-12-26',
            volume: 12300,
            avgVolume: 2100,
            premium: 3200000,
            sentiment: 'bullish',
            time: '14:25:18',
            type_detail: 'SWEEP'
        },
        {
            symbol: 'AMD',
            type: 'PUT',
            strike: 140,
            expiration: '2026-01-16',
            volume: 6700,
            avgVolume: 890,
            premium: 980000,
            sentiment: 'bearish',
            time: '14:21:33',
            type_detail: 'BLOCK'
        },
        {
            symbol: 'META',
            type: 'CALL',
            strike: 585,
            expiration: '2025-12-12',
            volume: 9800,
            avgVolume: 1450,
            premium: 2100000,
            sentiment: 'bullish',
            time: '14:18:27',
            type_detail: 'SWEEP'
        }
    ];
    
    renderOptionsFlow();
    
    // Add event listeners
    document.getElementById('flow-filter').addEventListener('change', renderOptionsFlow);
    document.getElementById('refresh-flow').addEventListener('click', refreshOptionsFlow);
}

function renderOptionsFlow() {
    const container = document.getElementById('options-flow');
    const filter = document.getElementById('flow-filter').value;
    
    let filteredData = optionsFlowData;
    if (filter !== 'all') {
        filteredData = optionsFlowData.filter(item => {
            if (filter === 'calls') return item.type === 'CALL';
            if (filter === 'puts') return item.type === 'PUT';
            if (filter === 'sweeps') return item.type_detail === 'SWEEP';
            if (filter === 'blocks') return item.type_detail === 'BLOCK';
            return true;
        });
    }
    
    container.innerHTML = filteredData.map(item => `
        <div class="bg-gray-700 rounded-lg p-4 border-l-4 ${item.sentiment === 'bullish' ? 'border-green-400' : 'border-red-400'} hover:bg-gray-600 transition-colors cursor-pointer">
            <div class="flex justify-between items-start mb-2">
                <div class="flex items-center space-x-3">
                    <span class="font-bold text-lg">${item.symbol}</span>
                    <span class="px-2 py-1 rounded text-xs font-medium ${item.type === 'CALL' ? 'bg-green-600' : 'bg-red-600'}">${item.type}</span>
                    <span class="px-2 py-1 rounded text-xs font-medium bg-blue-600">${item.type_detail}</span>
                </div>
                <span class="text-sm text-gray-400">${item.time}</span>
            </div>
            <div class="grid grid-cols-3 gap-4 text-sm">
                <div>
                    <span class="text-gray-400">Strike:</span>
                    <span class="font-mono">$${item.strike}</span>
                </div>
                <div>
                    <span class="text-gray-400">Exp:</span>
                    <span class="font-mono">${item.expiration}</span>
                </div>
                <div>
                    <span class="text-gray-400">Volume:</span>
                    <span class="font-mono text-yellow-400">${item.volume.toLocaleString()}</span>
                </div>
            </div>
            <div class="mt-2 flex justify-between items-center">
                <div class="text-sm">
                    <span class="text-gray-400">Premium:</span>
                    <span class="font-mono text-green-400">$${(item.premium / 1000000).toFixed(1)}M</span>
                </div>
                <div class="text-sm">
                    <span class="text-gray-400">vs Avg:</span>
                    <span class="font-mono text-blue-400">${(item.volume / item.avgVolume).toFixed(1)}x</span>
                </div>
            </div>
        </div>
    `).join('');
}

function refreshOptionsFlow() {
    // Simulate refreshing data
    const button = document.getElementById('refresh-flow');
    button.textContent = 'Refreshing...';
    button.disabled = true;
    
    setTimeout(() => {
        // Add new random data
        const symbols = ['TSLA', 'AAPL', 'NVDA', 'AMD', 'META', 'GOOGL', 'MSFT', 'AMZN'];
        const types = ['CALL', 'PUT'];
        const sentiments = ['bullish', 'bearish'];
        const details = ['SWEEP', 'BLOCK'];
        
        const newItem = {
            symbol: symbols[Math.floor(Math.random() * symbols.length)],
            type: types[Math.floor(Math.random() * types.length)],
            strike: Math.floor(Math.random() * 500) + 100,
            expiration: '2025-12-12',
            volume: Math.floor(Math.random() * 15000) + 5000,
            avgVolume: Math.floor(Math.random() * 2000) + 500,
            premium: Math.floor(Math.random() * 3000000) + 500000,
            sentiment: sentiments[Math.floor(Math.random() * sentiments.length)],
            time: new Date().toLocaleTimeString(),
            type_detail: details[Math.floor(Math.random() * details.length)]
        };
        
        optionsFlowData.unshift(newItem);
        if (optionsFlowData.length > 10) {
            optionsFlowData.pop();
        }
        
        renderOptionsFlow();
        button.textContent = 'Refresh';
        button.disabled = false;
    }, 1000);
}

// Watchlist initialization
function initializeWatchlist() {
    watchlistData = [
        { symbol: 'TSLA', price: 248.42, change: 6.78, changePercent: 2.8, volume: 45678900, signal: 'BUY' },
        { symbol: 'AAPL', price: 195.89, change: 0.98, changePercent: 0.5, volume: 23456789, signal: 'HOLD' },
        { symbol: 'NVDA', price: 485.21, change: 5.92, changePercent: 1.2, volume: 34567890, signal: 'BUY' },
        { symbol: 'AMD', price: 142.65, change: -1.14, changePercent: -0.8, volume: 12345678, signal: 'SELL' },
        { symbol: 'META', price: 582.45, change: 8.92, changePercent: 1.6, volume: 18765432, signal: 'BUY' }
    ];
    
    renderWatchlist();
}

function renderWatchlist() {
    const tbody = document.getElementById('watchlist-table');
    tbody.innerHTML = watchlistData.map(item => `
        <tr class="border-b border-gray-700 hover:bg-gray-700 transition-colors">
            <td class="py-3 font-bold">${item.symbol}</td>
            <td class="py-3 text-right font-mono">$${item.price.toFixed(2)}</td>
            <td class="py-3 text-right font-mono ${item.change >= 0 ? 'text-green-400' : 'text-red-400'}">
                ${item.change >= 0 ? '+' : ''}${item.change.toFixed(2)} (${item.changePercent >= 0 ? '+' : ''}${item.changePercent.toFixed(1)}%)
            </td>
            <td class="py-3 text-right font-mono text-gray-400">${(item.volume / 1000000).toFixed(1)}M</td>
            <td class="py-3 text-center">
                <span class="px-2 py-1 rounded text-xs font-medium ${
                    item.signal === 'BUY' ? 'bg-green-600' : 
                    item.signal === 'SELL' ? 'bg-red-600' : 'bg-gray-600'
                }">${item.signal}</span>
            </td>
        </tr>
    `).join('');
}

// Alerts initialization
function initializeAlerts() {
    alertsData = [
        { type: 'success', message: 'TSLA breakout signal confirmed', time: '2 min ago' },
        { type: 'warning', message: 'High volatility detected in NVDA', time: '5 min ago' },
        { type: 'info', message: 'Market open - increased volume', time: '1 hour ago' },
        { type: 'error', message: 'Portfolio delta exceeding threshold', time: '3 hours ago' }
    ];
    
    renderAlerts();
}

function renderAlerts() {
    const container = document.getElementById('alerts-list');
    container.innerHTML = alertsData.map(alert => `
        <div class="bg-gray-700 rounded-lg p-3 border-l-4 ${
            alert.type === 'success' ? 'border-green-400' :
            alert.type === 'warning' ? 'border-yellow-400' :
            alert.type === 'error' ? 'border-red-400' : 'border-blue-400'
        }">
            <div class="text-sm font-medium">${alert.message}</div>
            <div class="text-xs text-gray-400 mt-1">${alert.time}</div>
        </div>
    `).join('');
}

// Signal generator
function initializeSignalGenerator() {
    document.getElementById('generate-signal').addEventListener('click', generateSignal);
}

function generateSignal() {
    const symbol = document.getElementById('signal-symbol').value.toUpperCase();
    const strategy = document.getElementById('signal-strategy').value;
    
    if (!symbol) {
        alert('Please enter a stock symbol');
        return;
    }
    
    const button = document.getElementById('generate-signal');
    const resultDiv = document.getElementById('signal-result');
    
    button.textContent = 'Analyzing...';
    button.disabled = true;
    
    // Simulate AI analysis
    setTimeout(() => {
        const signals = {
            momentum: {
                signal: 'BUY',
                entry: '$' + (Math.random() * 50 + 200).toFixed(2),
                target: '$' + (Math.random() * 50 + 250).toFixed(2),
                stop: '$' + (Math.random() * 30 + 180).toFixed(2),
                confidence: Math.floor(Math.random() * 20 + 80) + '%',
                reasoning: 'Strong momentum indicators with volume confirmation'
            },
            breakout: {
                signal: 'BUY',
                entry: '$' + (Math.random() * 50 + 200).toFixed(2),
                target: '$' + (Math.random() * 50 + 260).toFixed(2),
                stop: '$' + (Math.random() * 30 + 190).toFixed(2),
                confidence: Math.floor(Math.random() * 20 + 75) + '%',
                reasoning: 'Breaking above key resistance level with high volume'
            },
            reversal: {
                signal: 'SELL',
                entry: '$' + (Math.random() * 50 + 200).toFixed(2),
                target: '$' + (Math.random() * 50 + 180).toFixed(2),
                stop: '$' + (Math.random() * 30 + 220).toFixed(2),
                confidence: Math.floor(Math.random() * 20 + 70) + '%',
                reasoning: 'Overbought conditions with bearish divergence'
            },
            scalping: {
                signal: 'BUY',
                entry: '$' + (Math.random() * 20 + 240).toFixed(2),
                target: '$' + (Math.random() * 10 + 245).toFixed(2),
                stop: '$' + (Math.random() * 10 + 235).toFixed(2),
                confidence: Math.floor(Math.random() * 15 + 85) + '%',
                reasoning: 'Short-term momentum with tight risk management'
            }
        };
        
        const signal = signals[strategy];
        
        resultDiv.innerHTML = `
            <div class="space-y-3">
                <div class="flex justify-between items-center">
                    <span class="font-bold">${symbol} - ${strategy.toUpperCase()}</span>
                    <span class="px-3 py-1 rounded text-sm font-medium ${signal.signal === 'BUY' ? 'bg-green-600' : 'bg-red-600'}">${signal.signal}</span>
                </div>
                <div class="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <span class="text-gray-400">Entry:</span>
                        <span class="font-mono">${signal.entry}</span>
                    </div>
                    <div>
                        <span class="text-gray-400">Target:</span>
                        <span class="font-mono">${signal.target}</span>
                    </div>
                    <div>
                        <span class="text-gray-400">Stop:</span>
                        <span class="font-mono">${signal.stop}</span>
                    </div>
                    <div>
                        <span class="text-gray-400">Confidence:</span>
                        <span class="font-mono text-blue-400">${signal.confidence}</span>
                    </div>
                </div>
                <div class="text-sm text-gray-300">
                    <strong>Analysis:</strong> ${signal.reasoning}
                </div>
            </div>
        `;
        
        resultDiv.classList.remove('hidden');
        button.textContent = 'Generate Signal';
        button.disabled = false;
        
        // Add animation
        anime({
            targets: resultDiv,
            opacity: [0, 1],
            translateY: [-20, 0],
            duration: 500,
            easing: 'easeOutQuad'
        });
    }, 2000);
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [30, 0],
                    duration: 800,
                    easing: 'easeOutQuad',
                    delay: anime.stagger(100)
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards
    document.querySelectorAll('.card-hover').forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
}

// Real-time updates
function startRealTimeUpdates() {
    // Update watchlist prices every 5 seconds
    setInterval(() => {
        watchlistData.forEach(item => {
            const change = (Math.random() - 0.5) * 2;
            item.price += change;
            item.change += change;
            item.changePercent = (item.change / (item.price - item.change)) * 100;
        });
        renderWatchlist();
    }, 5000);
    
    // Update portfolio Greeks every 10 seconds
    setInterval(() => {
        const delta = document.getElementById('portfolio-delta');
        const gamma = document.getElementById('portfolio-gamma');
        const theta = document.getElementById('portfolio-theta');
        const vega = document.getElementById('portfolio-vega');
        
        // Simulate small changes
        delta.textContent = (parseInt(delta.textContent.replace(/[+,]/g, '')) + Math.floor(Math.random() * 20 - 10)).toLocaleString();
        gamma.textContent = (parseInt(gamma.textContent.replace(/[+,]/g, '')) + Math.floor(Math.random() * 4 - 2)).toLocaleString();
        theta.textContent = (parseInt(theta.textContent.replace(/[+,]/g, '')) + Math.floor(Math.random() * 10 - 5)).toLocaleString();
        vega.textContent = (parseInt(vega.textContent.replace(/[+,]/g, '')) + Math.floor(Math.random() * 50 - 25)).toLocaleString();
    }, 10000);
    
    // Add new alerts occasionally
    setInterval(() => {
        const alertTypes = ['success', 'warning', 'info'];
        const messages = [
            'New unusual activity detected',
            'Options flow increasing',
            'Market volatility spike',
            'Technical signal triggered',
            'Volume surge detected'
        ];
        
        const newAlert = {
            type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
            message: messages[Math.floor(Math.random() * messages.length)],
            time: 'Just now'
        };
        
        alertsData.unshift(newAlert);
        if (alertsData.length > 8) {
            alertsData.pop();
        }
        renderAlerts();
    }, 15000);
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatPercent(value) {
    return (value >= 0 ? '+' : '') + value.toFixed(2) + '%';
}

// Export functions for other pages
window.OptionsFlowPro = {
    formatCurrency,
    formatPercent,
    initializeScrollAnimations
};