from rest_framework import generics, permissions
from django.contrib.auth.models import User
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import RegisterSerializer
from rest_framework.views import APIView
from google.oauth2 import id_token
from google.auth.transport import requests

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self, request):
        from django.contrib.auth import authenticate
        username = request.data.get("username")
        password = request.data.get("password")
        user = authenticate(username=username, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({"access": str(refresh.access_token)})
        return Response({"error": "Invalid credentials"}, status=400)

class GoogleLoginView(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self, request):
        print("Request data:", request.data)  # <- DEBUG
        token = request.data.get('token')
        try:
            idinfo = id_token.verify_oauth2_token(
    token, 
    requests.Request(),
    "638012822623-a41joomsaj86l7it7uik0o8hdanfr8t1.apps.googleusercontent.com"  # Remplace par le client ID exact de Google Cloud
)
            email = idinfo['email']
            user, created = User.objects.get_or_create(username=email, defaults={"email": email})
            refresh = RefreshToken.for_user(user)
            return Response({"access": str(refresh.access_token)})
        except Exception as e:
            return Response({"error": str(e)}, status=400)

class UserView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        user = request.user
        return Response({"username": user.username, "email": user.email})
