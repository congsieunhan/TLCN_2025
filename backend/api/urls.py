from django.urls import path
from . import views
from .views import GioHangView 
from .views import SanPhamDetailAPIView 
urlpatterns = [
    path('products/', views.get_all_sanpham, name='get_all_sanpham'),
    path('products/<int:pk>/', SanPhamDetailAPIView.as_view(), name='product-detail'),
    path('giohang/', GioHangView.as_view(), name='gio_hang'),
]

