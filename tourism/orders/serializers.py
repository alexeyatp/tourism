from rest_framework import serializers
from .models import Booking
from tours.serializers import TourSerializer
from users.serializers import UserSerializer

class BookingSerializer(serializers.ModelSerializer):
    tour_details = TourSerializer(source='tour', read_only=True)
    user_details = UserSerializer(source='user', read_only=True)
    
    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ['user']