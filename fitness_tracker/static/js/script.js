// MyFitnessBuddy Frontend JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize components
    initializeCharts();
    initializeForms();
    initializeModals();
    initializeTooltips();

    console.log('MyFitnessBuddy initialized successfully!');
});

// Chart Initialization
function initializeCharts() {
    // BMI Chart Configuration
    const bmiChartElements = document.querySelectorAll('[id*="bmiChart"]');
    bmiChartElements.forEach(element => {
        if (element && typeof Chart !== 'undefined') {
            // Chart will be initialized by individual page scripts
            console.log('Chart element found:', element.id);
        }
    });
}

// Form Validation and Enhancement
function initializeForms() {
    // Real-time BMI calculation
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');

    if (weightInput && heightInput) {
        [weightInput, heightInput].forEach(input => {
            input.addEventListener('input', calculateBMIPreview);
        });
    }

    // Form submission with loading states
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="spinner"></span>Processing...';
            }
        });
    });

    // Activity form enhancements
    const activityTypeSelect = document.getElementById('activity_type');
    if (activityTypeSelect) {
        activityTypeSelect.addEventListener('change', handleActivityTypeChange);
    }
}

// Real-time BMI calculation preview
function calculateBMIPreview() {
    const weight = parseFloat(document.getElementById('weight')?.value);
    const height = parseFloat(document.getElementById('height')?.value);

    if (weight && height && height > 0) {
        const bmi = weight / Math.pow(height / 100, 2);
        const category = getBMICategory(bmi);

        // Show preview if element exists
        const preview = document.getElementById('bmi-preview');
        if (preview) {
            preview.innerHTML = `
                <div class="p-3 bg-blue-50 rounded-lg">
                    <p class="text-sm font-medium text-blue-800">Preview:</p>
                    <p class="text-lg font-bold text-blue-600">${bmi.toFixed(1)} - ${category}</p>
                </div>
            `;
        }
    }
}

// Get BMI Category
function getBMICategory(bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
}

// Handle activity type change
function handleActivityTypeChange(event) {
    const activityType = event.target.value;
    const distanceField = document.getElementById('distance');
    const caloriesField = document.getElementById('calories_burned');

    // Show/hide relevant fields based on activity type
    if (['Running', 'Cycling', 'Walking'].includes(activityType)) {
        if (distanceField) distanceField.parentElement.style.display = 'block';
    } else {
        if (distanceField) {
            distanceField.parentElement.style.display = 'none';
            distanceField.value = '';
        }
    }

    // Provide calorie estimates
    if (caloriesField && activityType) {
        const estimates = {
            'Running': '300-500 cal/30min',
            'Cycling': '200-400 cal/30min',
            'Walking': '100-200 cal/30min',
            'Swimming': '250-400 cal/30min',
            'Weightlifting': '150-250 cal/30min',
            'Yoga': '100-180 cal/30min'
        };

        const estimate = estimates[activityType];
        if (estimate) {
            caloriesField.placeholder = `Estimate: ${estimate}`;
        }
    }
}

// Modal functionality
function initializeModals() {
    // Close modals with escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });

    // Close modals when clicking backdrop
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-backdrop')) {
            closeAllModals();
        }
    });
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

// Tooltip initialization
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(event) {
    const text = event.target.getAttribute('data-tooltip');
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip absolute z-50 bg-gray-900 text-white text-sm px-2 py-1 rounded shadow-lg';
    tooltip.textContent = text;
    tooltip.id = 'tooltip';

    document.body.appendChild(tooltip);

    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = rect.left + 'px';
    tooltip.style.top = (rect.top - tooltip.offsetHeight - 5) + 'px';
}

function hideTooltip() {
    const tooltip = document.getElementById('tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Data fetching utilities
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        showNotification('Error loading data', 'error');
        return null;
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transition-all duration-300 transform translate-x-full`;

    const bgColor = {
        'success': 'bg-green-500',
        'error': 'bg-red-500',
        'warning': 'bg-yellow-500',
        'info': 'bg-blue-500'
    }[type] || 'bg-blue-500';

    notification.className += ` ${bgColor} text-white`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Local storage utilities
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('LocalStorage save error:', error);
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('LocalStorage load error:', error);
        return null;
    }
}

// Date formatting utilities
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Number formatting utilities
function formatNumber(num, decimals = 1) {
    return parseFloat(num).toFixed(decimals);
}

// Progress tracking
function updateProgress(current, target) {
    const percentage = Math.min((current / target) * 100, 100);
    const progressBars = document.querySelectorAll('.progress-fill');

    progressBars.forEach(bar => {
        bar.style.width = `${percentage}%`;
    });

    return percentage;
}

// Theme toggle (if implemented)
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    saveToLocalStorage('theme', newTheme);
}

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = loadFromLocalStorage('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
}

// Export functions for global use
window.FitTracker = {
    calculateBMIPreview,
    getBMICategory,
    showNotification,
    fetchData,
    formatDate,
    formatDateTime,
    formatNumber,
    updateProgress,
    toggleTheme
};

// Initialize theme on load
initializeTheme();
