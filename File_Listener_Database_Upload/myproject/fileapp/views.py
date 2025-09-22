
from django.shortcuts import render, redirect
from .forms import FileUploadForm
from .models import UploadedFile


def upload_file(request):
    if request.method == 'POST':
        form = FileUploadForm(request.POST, request.FILES)
        if form.is_valid():
            uploaded_file = form.save()
            file_path = uploaded_file.file.path

            try:
                # CSV files
                if uploaded_file.file.name.endswith('.csv'):
                    df = pd.read_csv(file_path, encoding='utf-8', errors='replace')
                    uploaded_file.content = df.to_json()

                # Excel files
                elif uploaded_file.file.name.endswith(('.xls', '.xlsx')):
                    df = pd.read_excel(file_path)
                    uploaded_file.content = df.to_json()

                # Other text files
                else:
                    with open(file_path, 'r', encoding='utf-8', errors='replace') as f:
                        uploaded_file.content = f.read()

                uploaded_file.save()
            except Exception as e:
                uploaded_file.content = f"Error reading file: {str(e)}"
                uploaded_file.save()

            return redirect('file_list')
    else:
        form = FileUploadForm()

    return render(request, 'upload.html', {'form': form})



def file_list(request):
    files = UploadedFile.objects.all().order_by('-uploaded_at')
    return render(request, 'list.html', {'files': files})

def home(request):
    return redirect('upload_file')  # or render a template
