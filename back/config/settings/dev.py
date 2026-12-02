from .base import *  # noqa: F401,F403

DEBUG = True

ALLOWED_HOSTS = ["localhost", "127.0.0.1"]

CORS_ALLOWED_ORIGINS = ["http://localhost:3000"]

# No desenvolvimento, e-mails aparecem no terminal em vez de serem enviados
EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"