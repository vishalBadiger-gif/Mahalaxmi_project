import pandas as pd
from datetime import datetime

from django.contrib.auth import authenticate
from django.db import transaction as db_transaction

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    HomeData,
    AboutData,
    ProductData,
    ContactInquiry,
    BranchData,
    Transaction,
    TransactionExcelUpload
)


# ================= ADMIN LOGIN =================

@api_view(['POST'])
@permission_classes([AllowAny])
def admin_login(request):

    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user:
        refresh = RefreshToken.for_user(user)

        return Response({
            "access": str(refresh.access_token),
            "message": "Login Successful"
        })

    return Response({"error": "Invalid Credentials"}, status=401)


# ================= HOME =================

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def manage_home(request):

    if request.method == 'GET':

        homes = HomeData.objects.all()

        data = []

        for obj in homes:

            data.append({
                "id": obj.id,
                "title": obj.title,
                "subtitle": obj.subtitle,
                "image": obj.image.url if obj.image else None
            })

        return Response(data)

    if request.method == 'POST':

        if not request.user.is_authenticated:
            return Response(status=401)

        HomeData.objects.create(
            title=request.POST.get('title'),
            subtitle=request.POST.get('subtitle'),
            image=request.FILES.get('image')
        )

        return Response({"status": "success"})


# ================= ABOUT =================

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def manage_about_us(request):

    if request.method == 'GET':

        obj = AboutData.objects.last()

        if not obj:
            return Response({})

        return Response({
            "journey": obj.journey,
            "capacity": obj.capacity,
            "mission": obj.mission,
            "image": obj.image.url if obj.image else None
        })

    if request.method == 'POST':

        if not request.user.is_authenticated:
            return Response(status=401)

        AboutData.objects.create(
            journey=request.POST.get('journey'),
            capacity=request.POST.get('capacity'),
            mission=request.POST.get('mission'),
            image=request.FILES.get('image')
        )

        return Response({"status": "success"})


# ================= PRODUCTS =================

# ================= PRODUCTS =================
@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def manage_product(request, pk=None):
    if request.method == 'GET':
        if pk:
            # Fetch ONE specific product
            try:
                p = ProductData.objects.get(pk=pk)
                data = {
                    "id": p.id,
                    "name": p.name,
                    "description": p.description,
                    "img0": p.img0.url if p.img0 else None,
                    "img1": p.img1.url if p.img1 else None,
                    "img2": p.img2.url if p.img2 else None,
                    "img3": p.img3.url if p.img3 else None,
                    "img4": p.img4.url if p.img4 else None,
                }
                return Response(data)
            except ProductData.DoesNotExist:
                return Response({"error": "Product not found"}, status=404)
        else:
            # Fetch ALL products
            products = ProductData.objects.all().order_by('-id')
            data = []
            for p in products:
                data.append({
                    "id": p.id,
                    "name": p.name,
                    "description": p.description,
                    "img0": p.img0.url if p.img0 else None,
                    "img1": p.img1.url if p.img1 else None,
                    "img2": p.img2.url if p.img2 else None,
                    "img3": p.img3.url if p.img3 else None,
                    "img4": p.img4.url if p.img4 else None,
                })
            return Response(data)

    if request.method == 'POST':
        # ... keep your POST logic as it is ...
        name = request.data.get('name')
        description = request.data.get('description')
        ProductData.objects.create(
            name=name,
            description=description,
            img0=request.FILES.get('img0'),
            img1=request.FILES.get('img1'),
            img2=request.FILES.get('img2'),
            img3=request.FILES.get('img3'),
            img4=request.FILES.get('img4'),
        )
        return Response({"status": "success"})
# ================= CONTACT =================

@api_view(['GET', 'POST', 'DELETE'])
@permission_classes([AllowAny])
def manage_contact(request, pk=None):

    if request.method == 'GET':

        if not request.user.is_authenticated:
            return Response(status=401)

        contacts = ContactInquiry.objects.all().order_by('-id')

        return Response(list(contacts.values()))

    if request.method == 'POST':

        ContactInquiry.objects.create(
            name=request.POST.get('name'),
            email=request.POST.get('email'),
            mobile=request.POST.get('mobile'),
            subject=request.POST.get('subject'),
            comment=request.POST.get('comment')
        )

        return Response({"status": "sent"})

    if request.method == 'DELETE':

        if not request.user.is_authenticated:
            return Response(status=401)

        ContactInquiry.objects.filter(id=pk).delete()

        return Response({"status": "deleted"})


# ================= BRANCH =================

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def manage_branch(request):

    if request.method == 'GET':

        branches = BranchData.objects.all()

        return Response(list(branches.values()))

    if request.method == 'POST':

        if not request.user.is_authenticated:
            return Response(status=401)

        BranchData.objects.create(
            name=request.POST.get('name'),
            mobile=request.POST.get('mobile')
        )

        return Response({"status": "success"})


# ================= TRANSACTION EXCEL UPLOAD =================

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def upload_transaction_excel_api(request):

    file = request.FILES.get("file")

    if not file:
        return Response({"error": "File not provided"}, status=400)

    excel_obj = TransactionExcelUpload.objects.create(
        excel_file=file
    )

    df = pd.read_excel(excel_obj.excel_file.path)

    Transaction.objects.all().delete()

    with db_transaction.atomic():

        for _, row in df.iterrows():

            try:

                date = datetime.strptime(
                    str(row['Transaction Date (dd/mm/yyyy)']),
                    "%d/%m/%Y"
                )

                Transaction.objects.create(
                    transaction_date=date,
                    particulars=str(row['Particulars']),
                    amount=row['Amount(INR)'],
                    debit_credit=str(row['Debit/Credit'])
                )

            except Exception as e:
                print("Skipping row:", e)

    return Response({
        "message": "Transactions Uploaded Successfully"
    })


# ================= TRANSACTION SEARCH =================

@api_view(['GET'])
@permission_classes([AllowAny])
def search_transactions_api(request):

    search = request.GET.get("search", "")

    queryset = Transaction.objects.filter(
        particulars__icontains=search
    ).order_by("-transaction_date")

    data = []

    for t in queryset:

        data.append({
            "date": t.transaction_date.strftime("%d-%m-%Y"),
            "particulars": t.particulars,
            "amount": float(t.amount),
            "type": t.debit_credit
        })

    return Response(data)