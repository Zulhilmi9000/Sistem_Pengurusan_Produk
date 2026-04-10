const table = document.getElementById("productTable");
const form = document.getElementById("productForm");

// =========================
// FETCH DATA (API)
// =========================
fetch("https://dummyjson.com/products?limit=10")
    .then(res => res.json())
    .then(data => {
        data.products.forEach(product => {
            tambahRow(product.title, product.category, product.price);
        });
    });

// =========================
// FUNCTION TAMBAH ROW
// =========================
function tambahRow(nama, kategori, harga) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${nama}</td>
        <td>${kategori}</td>
        <td>${harga}</td>
        <td><button class="btn-delete">Hapus</button></td>
    `;

    // =========================
    // DELETE FUNCTION
    // =========================
    row.querySelector(".btn-delete").addEventListener("click", () => {
        row.remove();
    });

    table.appendChild(row);
}

// =========================
// FORM SUBMIT
// =========================
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("namaProduk").value;
    const kategori = document.getElementById("kategori").value;
    const harga = document.getElementById("harga").value;

    tambahRow(nama, kategori, harga);

    console.log("Produk ditambah:", nama, kategori, harga);

    form.reset();
});