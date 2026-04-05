from rest_framework import generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.utils import timezone
from datetime import timedelta
from .models import Profile, ProfileView
from .serializers import UserSerializer, ProfileSerializer

class RegisterUser(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.AllowAny]

class UserProfile(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        profile, created = Profile.objects.get_or_create(user=self.request.user)
        return profile

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_stats(request):
    try:
        profile = Profile.objects.get(user=request.user)
        ninety_days_ago = timezone.now() - timedelta(days=90)
        
        # Count views in last 90 days
        search_appearances = ProfileView.objects.filter(
            profile=profile,
            viewed_at__gte=ninety_days_ago
        ).count()

        # Count applications received (recruiter actions)
        from jobs.models import Application
        recruiter_actions = Application.objects.filter(
            job__user=request.user
        ).count()

        # Update profile stats
        profile.search_appearances = search_appearances
        profile.recruiter_actions = recruiter_actions
        profile.save()

        return Response({
            'search_appearances': search_appearances,
            'recruiter_actions': recruiter_actions,
            'profile_completion': get_completion(profile)
        })
    except Profile.DoesNotExist:
        return Response({'search_appearances': 0, 'recruiter_actions': 0})

def get_completion(profile):
    score = 0
    if profile.user.username: score += 10
    if profile.phone: score += 10
    if profile.bio: score += 15
    if profile.skills: score += 15
    if profile.education: score += 15
    if profile.employment: score += 15
    if profile.resume: score += 20
    return score

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def track_profile_view(request, profile_id):
    try:
        profile = Profile.objects.get(id=profile_id)
        ProfileView.objects.create(
            profile=profile,
            viewed_by=request.user
        )
        return Response({'status': 'tracked'})
    except Profile.DoesNotExist:
        return Response({'error': 'Profile not found'}, status=404)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def my_applications(request):
    from jobs.models import Application
    from jobs.serializers import ApplicationSerializer
    applications = Application.objects.filter(
        applicant=request.user
    ).select_related('job').order_by('-applied_at')
    
    data = []
    for app in applications:
        data.append({
            'id': app.id,
            'job_title': app.job.title,
            'company': app.job.company,
            'location': app.job.location,
            'status': app.status,
            'applied_at': app.applied_at.strftime('%d %b %Y'),
        })
    return Response(data)