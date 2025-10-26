from django.urls import path
from .views import RegisterView, LoginView, UserView, GoogleLogin

urlpatterns = [
    path('api/registration/', RegisterView.as_view(), name='signup'),
    path('api/login/', LoginView.as_view(), name='login'),
    path('auth/social/google/', GoogleLogin.as_view(), name='google_login'),
    path('user/', UserView.as_view(), name='user_info'),
]