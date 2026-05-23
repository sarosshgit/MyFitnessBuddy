// FitTracker Pro - Application Logic

// Global application state
let currentUser = null;
let bmiChart = null;
let profileBmiChart = null;

// Application data (simulating database)
const appData = {
  users: [
    {
      id: 1,
      username: "sarossh",
      email: "sarossh@fittracker.pro",
      password: "admin123",
      fullName: "Sarossh Mundroinaa",
      dateOfBirth: "2003-05-22",
      isPremium: true,
      isAdmin: true
    },
    {
      id: 2,
      username: "pavan",
      email: "pavan@fittracker.pro",
      password: "admin123", 
      fullName: "Pavan Singh",
      dateOfBirth: "1995-08-15",
      isPremium: true,
      isAdmin: true
    },
    {
      id: 3,
      username: "demo_user",
      email: "demo@example.com",
      password: "demo123",
      fullName: "Demo User",
      dateOfBirth: "1995-01-01",
      isPremium: false,
      isAdmin: false
    }
  ],
  bmiRecords: [
    {
      userId: 1,
      weight: 59,
      height: 176,
      bmi: 19.1,
      category: "Normal",
      date: "2025-09-15"
    },
    {
      userId: 1,
      weight: 60,
      height: 176,
      bmi: 19.4,
      category: "Normal", 
      date: "2025-09-10"
    },
    {
      userId: 1,
      weight: 58.5,
      height: 176,
      bmi: 18.9,
      category: "Normal",
      date: "2025-09-05"
    }
  ],
  activities: [
    {
      userId: 1,
      type: "Running",
      duration: 30,
      distance: 5,
      calories: 350,
      notes: "Morning run, felt great!",
      date: "2025-09-19"
    },
    {
      userId: 1,
      type: "Weightlifting",
      duration: 45,
      distance: null,
      calories: 200,
      notes: "Chest and triceps workout",
      date: "2025-09-18"
    },
    {
      userId: 1,
      type: "Cycling",
      duration: 60,
      distance: 15,
      calories: 400,
      notes: "Evening cycling session",
      date: "2025-09-17"
    }
  ]
};

// Utility Functions
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  
  // Show selected page
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
    
    // Update navigation active state
    updateNavigation(pageId);
    
    // Initialize page-specific content
    initializePage(pageId);
  }
}

function updateNavigation(activePageId) {
  // Remove active class from all nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  // Add active class to current page link
  const activeLink = document.querySelector(`[onclick="showPage('${activePageId}')"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }
}

function initializePage(pageId) {
  switch(pageId) {
    case 'dashboard':
      loadDashboard();
      break;
    case 'profile':
      loadBMITracker();
      break;
    case 'tracking':
      loadActivityTracker();
      break;
    case 'admin':
      loadAdminDashboard();
      break;
  }
}

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function getCurrentDate() {
  return new Date().toISOString().split('T')[0];
}

// Authentication Functions
function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  
  const user = appData.users.find(u => u.email === email && u.password === password);
  
  if (user) {
    currentUser = user;
    updateAuthState();
    showPage('dashboard');
    showNotification('Login successful!', 'success');
  } else {
    showNotification('Invalid email or password', 'error');
  }
}

function handleSignup(event) {
  event.preventDefault();
  
  const formData = {
    fullName: document.getElementById('signupName').value,
    email: document.getElementById('signupEmail').value,
    username: document.getElementById('signupUsername').value,
    dateOfBirth: document.getElementById('signupDob').value,
    password: document.getElementById('signupPassword').value
  };
  
  // Check if email already exists
  const existingUser = appData.users.find(u => u.email === formData.email);
  if (existingUser) {
    showNotification('Email already registered', 'error');
    return;
  }
  
  // Create new user
  const newUser = {
    id: appData.users.length + 1,
    username: formData.username,
    email: formData.email,
    password: formData.password,
    fullName: formData.fullName,
    dateOfBirth: formData.dateOfBirth,
    isPremium: false,
    isAdmin: false
  };
  
  appData.users.push(newUser);
  currentUser = newUser;
  updateAuthState();
  showPage('dashboard');
  showNotification('Account created successfully!', 'success');
}

function logout() {
  currentUser = null;
  updateAuthState();
  showPage('home');
  showNotification('Logged out successfully', 'success');
}

function updateAuthState() {
  const guestNav = document.querySelector('.nav-guest');
  const userNav = document.querySelector('.nav-user');
  const adminLink = document.getElementById('adminLink');
  
  if (currentUser) {
    guestNav.classList.add('hidden');
    userNav.classList.remove('hidden');
    
    // Show admin link for admin users
    if (currentUser.isAdmin) {
      adminLink.classList.remove('hidden');
    } else {
      adminLink.classList.add('hidden');
    }
  } else {
    guestNav.classList.remove('hidden');
    userNav.classList.add('hidden');
    adminLink.classList.add('hidden');
  }
}

// BMI Functions
function calculateBMI(weight, height) {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  return Math.round(bmi * 10) / 10;
}

function getBMICategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

function getBMIStatusClass(category) {
  switch(category) {
    case 'Underweight': return 'status--info';
    case 'Normal': return 'status--success';
    case 'Overweight': return 'status--warning';
    case 'Obese': return 'status--error';
    default: return 'status--info';
  }
}

function handleBMISubmit(event) {
  event.preventDefault();
  
  if (!currentUser) return;
  
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  
  const bmi = calculateBMI(weight, height);
  const category = getBMICategory(bmi);
  
  // Save BMI record
  const bmiRecord = {
    userId: currentUser.id,
    weight,
    height,
    bmi,
    category,
    date: getCurrentDate()
  };
  
  appData.bmiRecords.push(bmiRecord);
  
  // Show result
  const resultDiv = document.getElementById('bmiResult');
  const bmiSpan = document.getElementById('calculatedBMI');
  const categorySpan = document.getElementById('calculatedCategory');
  
  bmiSpan.textContent = bmi;
  categorySpan.textContent = category;
  categorySpan.className = `status ${getBMIStatusClass(category)}`;
  resultDiv.classList.remove('hidden');
  
  // Refresh displays
  loadBMIHistory();
  updateBMIChart();
  
  // Clear form
  document.getElementById('bmiForm').reset();
  
  showNotification('BMI recorded successfully!', 'success');
}

function loadBMIHistory() {
  if (!currentUser) return;
  
  const userBMIRecords = appData.bmiRecords
    .filter(record => record.userId === currentUser.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  
  const tbody = document.getElementById('bmiHistoryBody');
  tbody.innerHTML = '';
  
  userBMIRecords.forEach(record => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${formatDate(record.date)}</td>
      <td>${record.weight}</td>
      <td>${record.height}</td>
      <td>${record.bmi}</td>
      <td><span class="status ${getBMIStatusClass(record.category)}">${record.category}</span></td>
    `;
    tbody.appendChild(row);
  });
}

function updateBMIChart() {
  if (!currentUser) return;
  
  const userBMIRecords = appData.bmiRecords
    .filter(record => record.userId === currentUser.id)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  
  const dates = userBMIRecords.map(record => formatDate(record.date));
  const bmis = userBMIRecords.map(record => record.bmi);
  
  const chartData = {
    labels: dates,
    datasets: [{
      label: 'BMI',
      data: bmis,
      borderColor: '#1FB8CD',
      backgroundColor: 'rgba(31, 184, 205, 0.1)',
      tension: 0.4,
      fill: true
    }]
  };
  
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 15,
        max: 35
      }
    }
  };
  
  // Update dashboard chart
  const dashboardCtx = document.getElementById('bmiChart');
  if (dashboardCtx && bmiChart) {
    bmiChart.destroy();
  }
  if (dashboardCtx) {
    bmiChart = new Chart(dashboardCtx, {
      type: 'line',
      data: chartData,
      options: chartOptions
    });
  }
  
  // Update profile chart
  const profileCtx = document.getElementById('profileBmiChart');
  if (profileCtx && profileBmiChart) {
    profileBmiChart.destroy();
  }
  if (profileCtx) {
    profileBmiChart = new Chart(profileCtx, {
      type: 'line',
      data: chartData,
      options: chartOptions
    });
  }
}

// Activity Functions
function handleActivitySubmit(event) {
  event.preventDefault();
  
  if (!currentUser) return;
  
  const durationValue = document.getElementById('duration').value;
  const distanceValue = document.getElementById('distance').value;
  const caloriesValue = document.getElementById('calories').value;
  
  const formData = {
    type: document.getElementById('activityType').value,
    duration: durationValue ? parseInt(durationValue, 10) : 0,
    distance: distanceValue ? parseFloat(distanceValue) : null,
    calories: caloriesValue ? parseInt(caloriesValue, 10) : null,
    notes: document.getElementById('notes').value || ''
  };
  
  const activity = {
    userId: currentUser.id,
    ...formData,
    date: getCurrentDate()
  };
  
  appData.activities.push(activity);
  
  // Refresh displays
  loadActivityHistory();
  updateActivityStats();
  
  // Clear form
  document.getElementById('activityForm').reset();
  
  showNotification('Activity logged successfully!', 'success');
}

function loadActivityHistory() {
  if (!currentUser) return;
  
  const userActivities = appData.activities
    .filter(activity => activity.userId === currentUser.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  
  const tbody = document.getElementById('activityHistoryBody');
  if (tbody) {
    tbody.innerHTML = '';
    
    userActivities.forEach(activity => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${formatDate(activity.date)}</td>
        <td>${activity.type}</td>
        <td>${activity.duration || 0} min</td>
        <td>${activity.distance ? activity.distance + ' km' : '-'}</td>
        <td>${activity.calories ? activity.calories + ' cal' : '-'}</td>
        <td>${activity.notes || '-'}</td>
      `;
      tbody.appendChild(row);
    });
  }
}

function updateActivityStats() {
  if (!currentUser) return;
  
  const userActivities = appData.activities.filter(activity => activity.userId === currentUser.id);
  
  const totalActivities = userActivities.length;
  const totalDuration = userActivities.reduce((sum, activity) => {
    const duration = activity.duration || 0;
    return sum + (typeof duration === 'number' ? duration : 0);
  }, 0);
  const totalDistance = userActivities.reduce((sum, activity) => {
    const distance = activity.distance || 0;
    return sum + (typeof distance === 'number' ? distance : 0);
  }, 0);
  
  // Update tracking page stats
  const statsTotal = document.getElementById('statsTotal');
  const statsDuration = document.getElementById('statsDuration');
  const statsDistance = document.getElementById('statsDistance');
  
  if (statsTotal) statsTotal.textContent = totalActivities;
  if (statsDuration) statsDuration.textContent = totalDuration;
  if (statsDistance) statsDistance.textContent = totalDistance.toFixed(1);
}

function loadRecentActivities() {
  if (!currentUser) return;
  
  const userActivities = appData.activities
    .filter(activity => activity.userId === currentUser.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);
  
  const container = document.getElementById('recentActivities');
  if (!container) return;
  
  container.innerHTML = '';
  
  if (userActivities.length === 0) {
    container.innerHTML = '<p class="text-center">No activities logged yet.</p>';
    return;
  }
  
  userActivities.forEach(activity => {
    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item';
    
    const duration = activity.duration || 0;
    const distance = activity.distance ? activity.distance + ' km' : '';
    const calories = activity.calories ? activity.calories + ' cal' : '';
    
    activityItem.innerHTML = `
      <div class="activity-details">
        <h4>${activity.type}</h4>
        <div class="activity-meta">${formatDate(activity.date)} • ${duration} min</div>
      </div>
      <div class="activity-summary">
        ${distance}
        ${calories}
      </div>
    `;
    container.appendChild(activityItem);
  });
}

// Dashboard Functions
function loadDashboard() {
  if (!currentUser) return;
  
  // Update user name
  const userNameSpan = document.getElementById('userName');
  if (userNameSpan) {
    userNameSpan.textContent = currentUser.fullName;
  }
  
  // Load current BMI data
  const userBMIRecords = appData.bmiRecords
    .filter(record => record.userId === currentUser.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  
  const currentBMIElement = document.getElementById('currentBMI');
  const currentWeightElement = document.getElementById('currentWeight');
  const bmiCategoryElement = document.getElementById('bmiCategory');
  
  if (userBMIRecords.length > 0) {
    const latestRecord = userBMIRecords[0];
    if (currentBMIElement) currentBMIElement.textContent = latestRecord.bmi;
    if (currentWeightElement) currentWeightElement.textContent = latestRecord.weight;
    if (bmiCategoryElement) bmiCategoryElement.textContent = latestRecord.category;
  } else {
    if (currentBMIElement) currentBMIElement.textContent = '--';
    if (currentWeightElement) currentWeightElement.textContent = '--';
    if (bmiCategoryElement) bmiCategoryElement.textContent = 'No data';
  }
  
  // Load activity stats
  const userActivities = appData.activities.filter(activity => activity.userId === currentUser.id);
  const totalActivitiesElement = document.getElementById('totalActivities');
  if (totalActivitiesElement) {
    totalActivitiesElement.textContent = userActivities.length;
  }
  
  // Calculate weekly duration (last 7 days)
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weeklyActivities = userActivities.filter(activity => 
    new Date(activity.date) >= weekAgo
  );
  const weeklyDuration = weeklyActivities.reduce((sum, activity) => {
    const duration = activity.duration || 0;
    return sum + (typeof duration === 'number' ? duration : 0);
  }, 0);
  
  const weeklyDurationElement = document.getElementById('weeklyDuration');
  if (weeklyDurationElement) {
    weeklyDurationElement.textContent = weeklyDuration;
  }
  
  // Load recent activities and BMI chart
  loadRecentActivities();
  updateBMIChart();
}

function loadBMITracker() {
  if (!currentUser) return;
  
  loadBMIHistory();
  updateBMIChart();
}

function loadActivityTracker() {
  if (!currentUser) return;
  
  loadActivityHistory();
  updateActivityStats();
}

// Admin Functions
function loadAdminDashboard() {
  if (!currentUser || !currentUser.isAdmin) return;
  
  // Update admin stats
  const totalUsers = appData.users.length;
  const premiumUsers = appData.users.filter(user => user.isPremium).length;
  const totalActivities = appData.activities.length;
  const totalBMIRecords = appData.bmiRecords.length;
  
  const adminTotalUsersEl = document.getElementById('adminTotalUsers');
  const adminPremiumUsersEl = document.getElementById('adminPremiumUsers');
  const adminTotalActivitiesEl = document.getElementById('adminTotalActivities');
  const adminTotalBMIEl = document.getElementById('adminTotalBMI');
  
  if (adminTotalUsersEl) adminTotalUsersEl.textContent = totalUsers;
  if (adminPremiumUsersEl) adminPremiumUsersEl.textContent = premiumUsers;
  if (adminTotalActivitiesEl) adminTotalActivitiesEl.textContent = totalActivities;
  if (adminTotalBMIEl) adminTotalBMIEl.textContent = totalBMIRecords;
  
  // Load users table
  const tbody = document.getElementById('usersTableBody');
  if (tbody) {
    tbody.innerHTML = '';
    
    appData.users.forEach(user => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.fullName}</td>
        <td>${user.email}</td>
        <td>${user.username}</td>
        <td><span class="status ${user.isPremium ? 'status--success' : 'status--info'}">${user.isPremium ? 'Yes' : 'No'}</span></td>
        <td><span class="status ${user.isAdmin ? 'status--warning' : 'status--info'}">${user.isAdmin ? 'Yes' : 'No'}</span></td>
        <td>${formatDate(user.dateOfBirth)}</td>
      `;
      tbody.appendChild(row);
    });
  }
}

// Subscription Functions
function selectPlan(planName, amount) {
  const selectedPlanEl = document.getElementById('selectedPlan');
  const selectedAmountEl = document.getElementById('selectedAmount');
  const paymentModal = document.getElementById('paymentModal');
  
  if (selectedPlanEl) selectedPlanEl.textContent = planName.charAt(0).toUpperCase() + planName.slice(1) + ' Plan';
  if (selectedAmountEl) selectedAmountEl.textContent = amount;
  if (paymentModal) paymentModal.classList.remove('hidden');
}

function closePaymentModal() {
  const paymentModal = document.getElementById('paymentModal');
  if (paymentModal) paymentModal.classList.add('hidden');
}

function processPayment() {
  // Simulate payment processing
  showNotification('Payment processed successfully! (Demo mode)', 'success');
  
  // Upgrade user to premium
  if (currentUser) {
    currentUser.isPremium = true;
    showNotification('Welcome to Premium! 🎉', 'success');
  }
  
  closePaymentModal();
}

// Notification System
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      ${message}
    </div>
  `;
  
  // Add styles for notification
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    z-index: 3000;
    min-width: 250px;
    animation: slideIn 0.3s ease-out;
  `;
  
  // Set background color based on type
  switch(type) {
    case 'success':
      notification.style.backgroundColor = '#1FB8CD';
      break;
    case 'error':
      notification.style.backgroundColor = '#C0152F';
      break;
    case 'warning':
      notification.style.backgroundColor = '#A84B2F';
      break;
    default:
      notification.style.backgroundColor = '#626C71';
  }
  
  // Add animation keyframes if not already added
  if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
  
  document.body.appendChild(notification);
  
  // Auto remove after 4 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-in';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 4000);
}

// Modal click outside to close
document.addEventListener('click', function(event) {
  const modal = document.getElementById('paymentModal');
  if (event.target === modal) {
    closePaymentModal();
  }
});

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  // Check if user is logged in (in a real app, this would check session/token)
  updateAuthState();
  
  // Show home page by default
  showPage('home');
  
  // Initialize forms
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const bmiForm = document.getElementById('bmiForm');
  const activityForm = document.getElementById('activityForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  
  if (signupForm) {
    signupForm.addEventListener('submit', handleSignup);
  }
  
  if (bmiForm) {
    bmiForm.addEventListener('submit', handleBMISubmit);
  }
  
  if (activityForm) {
    activityForm.addEventListener('submit', handleActivitySubmit);
  }
});

// Expose functions globally for onclick handlers
window.showPage = showPage;
window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
window.logout = logout;
window.handleBMISubmit = handleBMISubmit;
window.handleActivitySubmit = handleActivitySubmit;
window.selectPlan = selectPlan;
window.closePaymentModal = closePaymentModal;
window.processPayment = processPayment;