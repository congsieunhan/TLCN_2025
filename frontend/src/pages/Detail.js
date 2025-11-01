import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./Detail.css"; // 👈 bạn sẽ tạo file này ở dưới

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/products/${id}/`)
      .then((res) => {
        setProduct(res.data);
        if (res.data.hinh_anh_list?.length > 0) {
          setSelectedImage(`http://127.0.0.1:8000${res.data.hinh_anh_list[0].hinh_anh}`);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Lỗi khi load chi tiết sản phẩm:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="loading">Đang tải...</p>;
  if (!product) return <p>Không tìm thấy sản phẩm.</p>;

  return (
    <div className="product-detail-container">
      {/* Ảnh sản phẩm */}
      <div className="product-images">
        <img
          src={selectedImage}
          alt={product.ten_sp}
          className="main-image"
        />
        <div className="thumbnail-container">
          {product.hinh_anh_list?.map((img) => (
            <img
              key={img.id}
              src={`http://127.0.0.1:8000${img.hinh_anh}`}
              alt={img.mo_ta}
              className={`thumbnail ${selectedImage === `http://127.0.0.1:8000${img.hinh_anh}` ? "active" : ""}`}
              onClick={() =>
                setSelectedImage(`http://127.0.0.1:8000${img.hinh_anh}`)
              }
            />
          ))}
        </div>
      </div>

      {/* Thông tin sản phẩm */}
      <div className="product-info">
        <h2>{product.ten_sp}</h2>
        <p className="brand">Hãng: {product.hang_sx}</p>
        <p className="price">{Number(product.gia).toLocaleString()} đ</p>
        <p className="status">Tình trạng: {product.tinh_trang}</p>
        <p className="storage">{product.thong_so}</p>

        <div className="actions">
          <button className="add-to-cart">🛒 Thêm vào giỏ hàng</button>
          <Link to="/" className="back-btn">⬅️ Quay lại cửa hàng</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
