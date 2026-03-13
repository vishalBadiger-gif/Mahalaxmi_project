from django.db import models

# 1. MANAGE HOME HERO DATA
class HomeData(models.Model):
    title = models.CharField(max_length=255, null=True, blank=True)
    subtitle = models.CharField(max_length=500, null=True, blank=True)
    image = models.ImageField(upload_to='home/', null=True, blank=True)

    def __str__(self):
        return self.title if self.title else "Home Data"

# 2. MANAGE ABOUT US DATA
class AboutData(models.Model):
    journey = models.TextField()
    capacity = models.TextField()
    mission = models.TextField()
    image = models.ImageField(upload_to='about/', null=True, blank=True)

    def __str__(self):
        return "About Us Data"

# 3. MANAGE PRODUCTS (Handled manually in views via img0-img4)
class ProductData(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    img0 = models.ImageField(upload_to='products/', null=True, blank=True)
    img1 = models.ImageField(upload_to='products/', null=True, blank=True)
    img2 = models.ImageField(upload_to='products/', null=True, blank=True)
    img3 = models.ImageField(upload_to='products/', null=True, blank=True)
    img4 = models.ImageField(upload_to='products/', null=True, blank=True)

    def __str__(self):
        return self.name

# 4. MANAGE CONTACT INQUIRIES (Stores data from public contact form)
class ContactInquiry(models.Model):
    name = models.CharField(max_length=255)
    email = models.EmailField()
    mobile = models.CharField(max_length=20)
    subject = models.CharField(max_length=255, null=True, blank=True)
    comment = models.TextField()  # Corrected field name as per your requirement
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Inquiry from {self.name}"

# 5. MANAGE BRANCH LOCATIONS
class BranchData(models.Model):
    name = models.CharField(max_length=255)
    mobile = models.CharField(max_length=20)

    def __str__(self):
        return self.name
    

class Transaction(models.Model):
    transaction_date = models.DateField()
    particulars = models.CharField(max_length=255)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    debit_credit = models.CharField(max_length=10) # 'Debit' or 'Credit'
    created_at = models.DateTimeField(auto_now_add=True)

class TransactionExcelUpload(models.Model):
    excel_file = models.FileField(upload_to='excel_uploads/')
    uploaded_at = models.DateTimeField(auto_now_add=True)