import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()
username = 'admin'
email = 'admin@example.com'
password = 'admin'

if User.objects.filter(username=username).exists():
    user = User.objects.get(username=username)
    user.set_password(password)
    user.save()
    print(f"Password for user '{username}' has been updated to '{password}'")
else:
    User.objects.create_superuser(username, email, password)
    print(f"Superuser '{username}' has been created with password '{password}'")
