import os
import django
import sys

sys.path.append('/Users/ekaterinavajskerber/Desktop/webtourism/tourism')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'tourism.settings')
django.setup()

from django.contrib.auth import get_user_model, authenticate

User = get_user_model()

username = "autotest_user"
password = "password123"
email = "test@example.com"

# Create user if not exists
if not User.objects.filter(username=username).exists():
    print(f"Creating user {username}...")
    User.objects.create_user(username=username, email=email, password=password)
else:
    print(f"User {username} already exists. Resetting password...")
    u = User.objects.get(username=username)
    u.set_password(password)
    u.save()

# Test authentication
print(f"Attempting to authenticate {username} with password {password}...")
user = authenticate(username=username, password=password)

if user is not None:
    print("Authentication SUCCESSFUL!")
else:
    print("Authentication FAILED!")
