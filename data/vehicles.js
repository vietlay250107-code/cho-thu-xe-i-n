window.vehicleData = {
  marketUpdated: "04/12/2026",
  sourceName: "XanhMoto",
  sourceUrl: "https://xanhmoto.vn/bai-viet/chinh-sach-tam-dung-30-ngay-va-bang-gia-moi",
  pickupDiscountPerDay: 20000,
  vehicles: [
    {
      id: "evo-max-lite",
      name: "VinFast Evo MAX Lite",
      image: "assets/evo-max-lite.png",
      imageSource: "https://xanhmoto.vn/uploads/vehicles/vinfast-evo-max-lite-6e4f18f9.webp",
      imageAlt: "Ảnh tham khảo VinFast Evo MAX Lite từ XanhMoto",
      speed: "Tối đa 49 km/h",
      description: "Thiết kế gọn nhẹ, phù hợp cho các chuyến đi trong đô thị. Tốc độ tối đa 49 km/h.",
      rates: [
        { period: "1–4 ngày", daily: 150000 },
        { period: "5–15 ngày", daily: 130000 },
        { period: "16–29 ngày", daily: 90000 },
        { period: "Từ 30 ngày", monthly: 1700000 }
      ],
      startingPrice: 70000,
      startingPriceNote: "Mức thấp nhất áp dụng cho 16–29 ngày khi tự nhận xe tại cửa hàng."
    },
    {
      id: "feliz-max",
      name: "VinFast Feliz MAX",
      image: "assets/feliz-max.png",
      imageSource: "https://xanhmoto.vn/uploads/vehicles/vinfast-feliz-max-a1683325.png",
      imageAlt: "Ảnh tham khảo VinFast Feliz MAX từ XanhMoto",
      speed: "Tối đa 70 km/h",
      description: "Lựa chọn linh hoạt cho lịch trình đô thị mỗi ngày. Tốc độ tối đa 70 km/h.",
      rates: [
        { period: "1–4 ngày", daily: 180000 },
        { period: "5–15 ngày", daily: 150000 },
        { period: "16–29 ngày", daily: 110000 },
        { period: "Từ 30 ngày", monthly: 2000000 }
      ],
      startingPrice: 90000,
      startingPriceNote: "Mức thấp nhất áp dụng cho 16–29 ngày khi tự nhận xe tại cửa hàng."
    }
  ]
};
