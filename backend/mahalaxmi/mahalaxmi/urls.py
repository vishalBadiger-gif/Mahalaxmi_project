from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from mahalaxmi_app.views import (
    admin_login, 
    manage_home, 
    manage_about_us, 
    manage_product, 
    manage_contact, 
    manage_branch,
    upload_transaction_excel_api,
    search_transactions_api
)

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # AUTHENTICATION
    path('api/login/', admin_login, name='admin_login'), 
    
    # CMS DATA
    path('api/manage-home/', manage_home),
    path('api/manage-about-us/', manage_about_us),
    path('api/manage-product/', manage_product), 
    path('api/manage-product/<int:pk>/', manage_product),
    path('api/manage-contact/', manage_contact),
    path('api/manage-contact/<int:pk>/', manage_contact),
    path('api/manage-branch/', manage_branch),

    # TRANSACTION & PAYMENT TRACKING
    # path('api/upload-transactions/', upload_transaction_excel_api),
    # path('api/search-transactions/', search_transactions_api),

    path('api/upload-transactions/', upload_transaction_excel_api),
    path('api/search-transactions/', search_transactions_api),

] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)