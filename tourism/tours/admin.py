from django.contrib import admin
from .models import Tour, TourImage

# Регистрируем модель
admin.site.register(Tour)
admin.site.register(TourImage)
