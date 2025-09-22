import os
import django
import time

from sympy import content
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler

# Setup Django environment
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "myproject.settings")
django.setup()

from fileapp.models import UploadedFile

# Directory to watch
WATCH_DIRECTORY = r"C:/pycharm/Data Analyst/File_Listener_Database_Upload"


class FileListenerHandler(FileSystemEventHandler):
    def on_created(self, event, uploaded_file=None):
        if not event.is_directory:
            try:
                file_path = event.src_path
                filename = os.path.basename(file_path)

                import chardet

                with open(file_path, 'rb') as f:
                    raw = f.read()
                    result = chardet.detect(raw)
                    encoding = result['encoding']

                uploaded_file.content = raw.decode(encoding)

                # Save to DB
                UploadedFile.objects.create(filename=filename, content=content)
                print(f"[INFO] Uploaded {filename} to database.")

            except Exception as e:
                print(f"[ERROR] Failed to upload {filename}: {str(e)}")


if __name__ == "__main__":
    event_handler = FileListenerHandler()
    observer = Observer()
    observer.schedule(event_handler, path=WATCH_DIRECTORY, recursive=False)
    observer.start()
    print(f"[INFO] Monitoring directory: {WATCH_DIRECTORY}")

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        observer.stop()
        print("[INFO] Stopped monitoring.")

    observer.join()