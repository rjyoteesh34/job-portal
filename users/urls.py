from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.RegisterUser.as_view()),
    path('profile/', views.UserProfile.as_view()),
    path('stats/', views.get_stats),
    path('track/<int:profile_id>/', views.track_profile_view),
    path('my-applications/', views.my_applications),
]