const check = () => {
    const t = document.getElementById("number").value;
    let ketQua;
     if (t % 2 == 0) {
        ketQua = "Đây là số chẵn";
    } else {
        ketQua = "Đây là số lẻ";
    }
    document.getElementById("kq").innerText = ketQua;
}