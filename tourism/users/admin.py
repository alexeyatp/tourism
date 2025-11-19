from django.contrib import admin
from .models import User

# Регистрируем модель
admin.site.register(User)