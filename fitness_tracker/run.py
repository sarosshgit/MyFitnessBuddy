#!/usr/bin/env python3
# Simple run script for FitTracker Pro

import os
import sys

def main():
    print("🏃‍♂️ Starting FitTracker Pro...")
    print("=" * 50)

    # Check if in correct directory
    if not os.path.exists('app.py'):
        print("❌ Error: app.py not found!")
        print("Please run this script from the fitness_tracker directory")
        sys.exit(1)

    # Check if virtual environment is activated
    if sys.prefix == sys.base_prefix:
        print("⚠️  Warning: Virtual environment not detected")
        print("Consider activating your virtual environment first")

    print("🚀 Launching application...")
    print("📊 Dashboard will be available at: http://localhost:5000")
    print("🔧 Admin panel available at: http://localhost:5000/admin")
    print("=" * 50)

    try:
        from app import app
        app.run(debug=True, host='0.0.0.0', port=5000)
    except ImportError as e:
        print(f"❌ Error importing app: {e}")
        print("Please ensure all dependencies are installed:")
        print("pip install -r requirements.txt")
        sys.exit(1)

if __name__ == "__main__":
    main()
