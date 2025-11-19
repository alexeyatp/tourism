from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from .models import Tour
from .serializers import TourSerializer

class TourViewSet(ModelViewSet):
    queryset = Tour.objects.all()
    serializer_class = TourSerializer
