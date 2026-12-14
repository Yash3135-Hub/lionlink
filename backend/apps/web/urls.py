from django.urls import path
from . import views

urlpatterns = [
    path("api/health", views.health_check, name="health_check"),
    path("api/public/pages", views.public_pages, name="public_pages"),
    path("api/public/enquiry", views.submit_enquiry, name="submit_enquiry"),
]