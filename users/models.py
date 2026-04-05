from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    ROLE_CHOICES = [
        ('seeker', 'Job Seeker'),
        ('recruiter', 'Recruiter'),
    ]
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='seeker')
    skills = models.TextField(blank=True)
    resume = models.FileField(upload_to='resumes/', blank=True, null=True)
    phone = models.CharField(max_length=15, blank=True)
    bio = models.TextField(blank=True)
    education = models.TextField(blank=True)
    employment = models.TextField(blank=True)
    languages = models.CharField(max_length=200, blank=True)
    internships = models.TextField(blank=True)
    projects = models.TextField(blank=True)
    accomplishments = models.TextField(blank=True)
    search_appearances = models.IntegerField(default=0)
    recruiter_actions = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.user.username} - {self.role}"

class ProfileView(models.Model):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE, related_name='views')
    viewed_at = models.DateTimeField(auto_now_add=True)
    viewed_by = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        ordering = ['-viewed_at']