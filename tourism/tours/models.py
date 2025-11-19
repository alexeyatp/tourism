from django.db import models

class Tour(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    country = models.CharField(max_length=100)
    city = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    duration_days = models.IntegerField()
    rating = models.FloatField(default=0.0)
    image = models.ImageField(upload_to='tours/')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class TourImage(models.Model):
    tour = models.ForeignKey(Tour, related_name='images', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='tour_images/')

    def __str__(self):
        return f"Image for {self.tour.title}"

