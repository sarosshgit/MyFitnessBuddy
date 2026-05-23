# FitTracker Pro - Setup Instructions

## Prerequisites
- Python 3.8 or higher
- pip (Python package installer)

## Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd fitness_tracker
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Set up environment variables (optional):**
   Create a `.env` file in the root directory:
   ```env
   SECRET_KEY=your-super-secret-key-here
   RAZORPAY_KEY_ID=your-razorpay-key-id
   RAZORPAY_KEY_SECRET=your-razorpay-key-secret
   ```

6. **Initialize the database:**
   The database will be automatically created when you run the app for the first time.

7. **Create an admin user:**
   You can manually insert an admin user into the database or modify the signup route temporarily to create admin users.

## Running the Application

1. **Start the Flask development server:**
   ```bash
   python app.py
   ```

2. **Open your browser and navigate to:**
   ```
   http://localhost:5000
   ```

## Default Admin Access

To create an admin user, you can manually insert into the database:

```sql
UPDATE users SET is_admin = TRUE WHERE username = 'your-username';
```

## Project Structure

```
fitness_tracker/
├── app.py                # Main Flask application
├── config.py             # Configuration settings
├── requirements.txt      # Python dependencies
├── database.db          # SQLite database (created automatically)
├── static/
│   ├── css/style.css     # Custom styling
│   └── js/script.js      # Frontend JavaScript
└── templates/
    ├── base.html         # Base template
    ├── index.html        # Landing page
    ├── login.html        # User login
    ├── signup.html       # User registration
    ├── dashboard.html    # Main dashboard
    ├── profile.html      # BMI tracking
    ├── tracking.html     # Activity logging
    ├── subscription.html # Premium plans
    └── admin.html        # Admin dashboard
```

## Key Features

### For Users:
- **User Authentication:** Secure login/signup system
- **BMI Tracking:** Calculate and track BMI with visual charts
- **Activity Logging:** Log workouts with duration, distance, calories
- **Dashboard:** Overview of fitness progress
- **Premium Subscriptions:** Razorpay integration for payments

### For Admins:
- **User Management:** View all registered users
- **Analytics:** Track total activities and BMI records
- **Premium Management:** Monitor subscription status

## API Endpoints

- `GET /` - Landing page
- `GET/POST /login` - User authentication
- `GET/POST /signup` - User registration
- `GET /dashboard` - User dashboard (login required)
- `GET/POST /profile` - BMI tracking (login required)
- `GET/POST /tracking` - Activity logging (login required)
- `GET /subscription` - Premium plans (login required)
- `GET /admin` - Admin dashboard (admin required)
- `GET /api/bmi-chart-data` - BMI chart data API
- `GET /logout` - User logout

## Customization

### Adding New Activity Types:
Edit the activity_type select options in `tracking.html`

### Modifying Subscription Plans:
Update the plans in `config.py` and `subscription.html`

### Styling Changes:
Modify `static/css/style.css` for custom styling

### Adding New Features:
1. Create new routes in `app.py`
2. Add corresponding HTML templates
3. Update navigation in `base.html`

## Deployment

### For Production:
1. Set `DEBUG = False` in config.py
2. Use a production WSGI server like Gunicorn
3. Set up a proper database (PostgreSQL/MySQL)
4. Configure environment variables
5. Set up SSL certificates
6. Configure Razorpay for live payments

### Environment Variables for Production:
```env
FLASK_ENV=production
SECRET_KEY=your-production-secret-key
DATABASE_URL=your-production-database-url
RAZORPAY_KEY_ID=your-live-razorpay-key
RAZORPAY_KEY_SECRET=your-live-razorpay-secret
```

## Security Considerations

1. **Change default secret key** in production
2. **Set up proper database permissions**
3. **Enable HTTPS** for production
4. **Validate all user inputs**
5. **Use environment variables** for sensitive data
6. **Regular security updates** for dependencies

## Support

For technical support or questions about FitTracker Pro:
- CEO: Sarossh Mundroinaa
- Co-Founder: Pavan Singh

Enjoy your fitness tracking journey with FitTracker Pro! 🏃‍♂️💪
