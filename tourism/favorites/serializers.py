from rest_framework import serializers
from .models import Favorite
from tours.serializers import TourSerializer

class FavoriteSerializer(serializers.ModelSerializer):
    tour_details = TourSerializer(source='tour', read_only=True)
    
    class Meta:
        model = Favorite
        fields = '__all__'
        read_only_fields = ['user']