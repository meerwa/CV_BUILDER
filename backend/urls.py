from django.urls import path
from api.views import RegisterView, LoginView, GoogleLoginView, UserView

urlpatterns = [
    path('api/signup/', RegisterView.as_view(), name='signup'),
    path('api/login/', LoginView.as_view(), name='login'),
    path('auth/google/', GoogleLoginView.as_view(), name='google-login'),  # <- essentiel
    path('api/user/', UserView.as_view(), name='user-info'),
]
