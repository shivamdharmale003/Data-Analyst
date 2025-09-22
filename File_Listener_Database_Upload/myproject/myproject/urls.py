from django.contrib import admin
from django.urls import path, include
from django.shortcuts import redirect

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', lambda request: redirect('upload_file')),  # redirect home to upload page
    path('', include('fileapp.urls')),
]
