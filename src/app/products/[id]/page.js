"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    if (params?.id) {
      fetchProduct();
    }
  }, [params?.id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);

      const productId = params.id;
      console.log("상품 조회 요청:", productId);

      const response = await fetch(`/api/products/${productId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("응답 상태:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      console.log("받은 상품 데이터:", data);

      setProduct(data);
    } catch (err) {
      console.error("상품 조회 실패:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("ko-KR").format(price) + "원";
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const createdAt = new Date(date);
    const diff = Math.floor((now - createdAt) / 1000);

    if (diff < 60) return "방금 전";
    if (diff < 3600) return Math.floor(diff / 60) + "분 전";
    if (diff < 86400) return Math.floor(diff / 3600) + "시간 전";
    if (diff < 604800) return Math.floor(diff / 86400) + "일 전";
    return createdAt.toLocaleDateString("ko-KR");
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-square bg-gray-300 rounded-lg"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-300 rounded w-3/4"></div>
              <div className="h-6 bg-gray-300 rounded w-1/2"></div>
              <div className="h-32 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-red-800 mb-2">
            상품을 불러올 수 없습니다
          </h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => router.push("/")}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            홈으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className="text-gray-500">상품 정보를 찾을 수 없습니다.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => router.back()}
        className="mb-6 text-gray-600 hover:text-gray-900 flex items-center gap-2"
      >
        <span>←</span> 뒤로가기
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 왼쪽: 이미지 갤러리 */}
        <div>
          <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4">
            {product.images && product.images.length > 0 ? (
              <img
                src={`/api/image?url=${encodeURIComponent(
                  product.images[selectedImageIndex].imageUrl
                )}`}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <span className="text-6xl">📷</span>
              </div>
            )}
          </div>

          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-5 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImageIndex === index
                      ? "border-blue-500"
                      : "border-transparent hover:border-gray-300"
                  }`}
                >
                  <img
                    src={`/api/image?url=${encodeURIComponent(image.imageUrl)}`}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 오른쪽: 상품 정보 */}
        <div>
          <div className="bg-white rounded-lg p-6 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                {product.condition}
              </span>
              {product.status === "sold" && (
                <span className="bg-gray-800 text-white text-xs px-3 py-1 rounded-full">
                  판매완료
                </span>
              )}
            </div>

            <h1 className="text-2xl font-bold mb-4">{product.title}</h1>

            <p className="text-3xl font-bold text-blue-600 mb-6">
              {formatPrice(product.price)}
            </p>

            <div className="border-t border-b py-4 mb-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">카테고리</span>
                <span className="font-medium">
                  {getCategoryName(product.category)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">상품 상태</span>
                <span className="font-medium">{product.condition}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">등록일</span>
                <span className="font-medium">
                  {getTimeAgo(product.createdAt)}
                </span>
              </div>
            </div>

            {product.status !== "sold" && (
              <div className="flex gap-3">
                <button className="flex-shrink-0 border border-gray-300 rounded-lg px-6 py-3 hover:bg-gray-50 transition-colors">
                  ❤️
                </button>
                <button className="flex-1 bg-blue-500 text-white rounded-lg px-6 py-3 font-semibold hover:bg-blue-600 transition-colors">
                  채팅하기
                </button>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg p-6">
            <h3 className="font-semibold mb-4">판매자 정보</h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-medium">판매자</p>
                <p className="text-sm text-gray-500">매너온도 36.5°C</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">상품 설명</h2>
        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
          {product.description || "상품 설명이 없습니다."}
        </p>
      </div>
    </div>
  );
}

function getCategoryName(category) {
  const categories = {
    electronics: "전자제품",
    fashion: "패션/의류",
    books: "도서",
    furniture: "가구/인테리어",
    etc: "기타",
  };
  return categories[category] || category;
}
