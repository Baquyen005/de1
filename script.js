// Khi người dùng click nút DANH MỤC
document.getElementById("btnDanhMuc").onclick = () => {
  // toggle: nếu có class "show" thì ẩn, nếu chưa có thì hiện
  document.getElementById("danhmuc").classList.toggle("show");
};
