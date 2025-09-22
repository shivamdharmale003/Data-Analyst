from django.shortcuts import render, redirect
from . models import Student

def index(request):
    return render(request, "index.html")

def register_form(request):
    if request.method == "POST":
        fn = request.POST["name"]
        ct = request.POST["contact"]
        em = request.POST["email"]
        pw = request.POST["password"]

        s = Student(name = fn, contact = ct, email = em, password = pw)
        s.save()
        return redirect("login")
    else:
        return redirect("index")


def login(request):
    return render(request, "login.html")

def login_form(request):
    if request.method == "POST":
        em = request.POST["email"]
        pw = request.POST["password"]

        data = Student.objects.filter(email = em, password = pw)
        if data:
            request.session["username"] = em
            return redirect("display")
        else:
            return redirect("login")
    else:
        return "Fail"

def display(request):
    data = Student.objects.all().order_by("-id")
    return render(request, "display.html", {"data": data})

def delete_student(request):
    id = request.GET["id"]
    Student.objects.filter(id = id).delete()
    return redirect("display")

def update_student(request):
    id = request.GET["id"]
    data = Student.objects.filter(id = id)
    return render(request, "profile_update.html", {"data": data})

def profile_update(request):
    if request.method == "POST":
        id = request.POST["id"]
        fn = request.POST["name"]
        ct = request.POST["contact"]
        em = request.POST["email"]
        pw = request.POST["password"]

        Student.objects.filter(id = id).update(name=fn, contact=ct, email=em, password=pw)
        return redirect("display")
    else:
        return "Fail"