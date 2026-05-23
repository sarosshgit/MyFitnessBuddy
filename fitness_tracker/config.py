import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'your-secret-key-here-change-in-production'
    DATABASE_PATH = 'fitness_tracker/database.db'

    # Razorpay configuration (for subscription payments)
    RAZORPAY_KEY_ID = os.environ.get('RAZORPAY_KEY_ID') or 'your-razorpay-key-id'
    RAZORPAY_KEY_SECRET = os.environ.get('RAZORPAY_KEY_SECRET') or 'your-razorpay-key-secret'

    # App configuration
    DEBUG = True

    # Company information
    COMPANY_INFO = {
        'name': 'FitTracker Pro',
        'ceo': 'Sarossh Mundroinaa',
        'co_founder': 'Pavan Singh',
        'description': 'Professional fitness tracking platform for modern athletes'
    }

    # Subscription plans (in INR)
    SUBSCRIPTION_PLANS = {
        'basic': {
            'name': 'Basic Plan',
            'price': 299,
            'duration': 30,  # days
            'features': ['BMI Tracking', 'Activity Logging', 'Basic Analytics']
        },
        'premium': {
            'name': 'Premium Plan',
            'price': 599,
            'duration': 30,  # days
            'features': ['All Basic Features', 'Advanced Analytics', 'Nutrition Tracking', 'Personal Trainer Chat']
        },
        'pro': {
            'name': 'Pro Plan',
            'price': 999,
            'duration': 30,  # days
            'features': ['All Premium Features', 'Custom Workout Plans', 'Video Consultations', 'Priority Support']
        }
    }
