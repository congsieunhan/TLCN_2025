import React, { useEffect, useState } from "react";
import "./Cart.css";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // 📦 Hàm load giỏ hàng
  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/giohang/?ten_dang_nhap=vana", {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      // Nếu API trả về {"message": "Giỏ hàng trống"}
      setCartItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // 🗑 Hàm xóa sản phẩm
  const handleDelete = async (ma_sp) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?")) return;

    try {
      const res = await fetch("http://localhost:8000/api/giohang/", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ten_dang_nhap: "vana",
          ma_sp: ma_sp,
        }),
      });

      const result = await res.json();

      if (res.ok) {
        alert(result.message || "Đã xóa sản phẩm khỏi giỏ hàng");
        fetchCart(); // reload lại giỏ hàng sau khi xóa
      } else {
        alert(result.error || "Lỗi khi xóa sản phẩm");
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // 💰 Tổng tiền
  const total = cartItems.reduce(
    (sum, item) => sum + item.so_luong * parseFloat(item.san_pham.gia),
    0
  );

  if (loading) return <div className="loading">Đang tải giỏ hàng...</div>;

  return (
    <div className="cart-container">
      <h2 className="cart-header">
        Giỏ hàng của bạn ({cartItems.length} sản phẩm)
      </h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Giỏ hàng đang trống.</p>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item, i) => {
              const giaGoc = parseFloat(item.san_pham.gia);
              const giam = item.san_pham.giam_phan_tram || 0;
              const giaSauGiam = giaGoc * (1 - giam / 100);

              return (
                <div key={i} className="cart-row">
                  <div className="cart-product">
                    <img
                      src={`http://127.0.0.1:8000${item.san_pham.hinh_anh_list[0]?.hinh_anh}`}
                      alt={item.san_pham.ten_sp}
                    />
                    <div>
                      <h3>{item.san_pham.ten_sp}</h3>
                      <p className="sku">SKU: {item.san_pham.id}</p>
                      <p className="old-price">
                        {giaGoc.toLocaleString()} VND{" "}
                        {giam > 0 && <span className="discount">-{giam}%</span>}
                      </p>
                      <p className="new-price">
                        {giaSauGiam.toLocaleString()} VND
                      </p>
                    </div>
                  </div>

                  <div className="cart-actions">
                    <input type="number" min="1" value={item.so_luong} readOnly />
                    <span className="subtotal">
                      {(giaSauGiam * item.so_luong).toLocaleString()} VND
                    </span>
                    {/* 🗑 Gắn sự kiện onClick */}
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(item.san_pham.ma_sp)}
                    >
                      🗑
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-total">
            <span>Tổng tiền:</span>
            <span>{total.toLocaleString()} VND</span>
          </div>
        </>
      )}
    </div>
  );
}
