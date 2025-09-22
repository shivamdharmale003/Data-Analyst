from django.db import models

class UploadedFile(models.Model):
    filename = models.CharField(max_length=255)
    file = models.FileField(upload_to='uploads/')
    content = models.TextField(blank=True)  # store readable content
    uploaded_at = models.DateTimeField(auto_now_add=True)


    def __str__(self):
        return self.filename
