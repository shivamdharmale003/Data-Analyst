from django .urls import path
from . import views
from django.conf import settings
from django.conf.urls.static import static


urlpatterns = [
    path('', views.index, name="index"),
    path('login', views.login, name="login"),

    path('register_form', views.register_form, name="register_form"),

    path('login_form', views.login_form, name="login_form"),

    path('display', views.display, name="display"),

    path('delete_student', views.delete_student, name="delete_student"),
    path('update_student', views.update_student, name="update_student"),

    path('profile_update', views.profile_update, name="profile_update"),

] + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)