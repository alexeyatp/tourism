from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from .models import Tour
from .serializers import TourSerializer

from django.db.models import Q

class TourViewSet(ModelViewSet):
    queryset = Tour.objects.all()
    serializer_class = TourSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        
        # Search (Multi-field)
        search_query = self.request.query_params.get('search', None)
        if search_query:
            queryset = queryset.filter(
                Q(title__icontains=search_query) |
                Q(description__icontains=search_query) |
                Q(country__icontains=search_query) |
                Q(city__icontains=search_query)
            )

        # Filter by Country (Exact or partial)
        country = self.request.query_params.get('country', None)
        if country:
            queryset = queryset.filter(country__icontains=country)

        # Filter by Price Range
        min_price = self.request.query_params.get('min_price', None)
        max_price = self.request.query_params.get('max_price', None)
        
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)

        return queryset
