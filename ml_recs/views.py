from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from rest_framework.decorators import api_view
from rest_framework.response import Response
from jobs.models import Job
import numpy as np

@api_view(['POST'])
def match_jobs(request):
    user_skills = request.data.get('skills', '')
    jobs = Job.objects.all()
    
    if not jobs:
        return Response({'matches': []})
    
    job_descriptions = [job.description for job in jobs]
    vectorizer = TfidfVectorizer()
    tfidf_matrix = vectorizer.fit_transform(job_descriptions + [user_skills])
    similarities = cosine_similarity(tfidf_matrix[-1], tfidf_matrix[:-1])[0]
    top_indices = np.argsort(similarities)[-5:][::-1]
    
    matches = []
    for i in top_indices:
        job = jobs[int(i)]
        matches.append({
            'id': job.id,
            'title': job.title,
            'company': job.company,
            'score': float(similarities[i])
        })
    
    return Response({'matches': matches})