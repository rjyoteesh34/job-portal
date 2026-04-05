from django.urls import path
from . import views

urlpatterns = [
    path('list/', views.JobList.as_view()),
    path('create/', views.JobCreate.as_view()),
    path('<int:pk>/', views.JobDetail.as_view()),
    path('<int:pk>/apply/', views.ApplyJob.as_view()),
]