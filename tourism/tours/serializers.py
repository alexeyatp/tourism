from rest_framework import serializers
from .models import Tour, TourImage

class TourImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = TourImage
        fields = ['id', 'image']

class TourSerializer(serializers.ModelSerializer):
    images = TourImageSerializer(many=True, read_only=True)

    class Meta:
        model = Tour
        fields = '__all__'
