describe('Ujian Sistem Pengurusan Produk', () => {

  beforeEach(() => {
    // Buka aplikasi (pastikan live server / localhost jalan)
    cy.visit('http://localhost:5500'); 
  });

  // =========================
  // 1. UJIAN PAPARAN
  // =========================
  it('Ujian Paparan: Tajuk dan jadual dipaparkan', () => {
    // Semak tajuk sistem
    cy.get('#title').should('exist').and('contain', 'Sistem Pengurusan Produk');

    // Semak jadual produk wujud
    cy.get('table').should('exist');

    // Semak sekurang-kurangnya ada data dalam jadual
    cy.get('tbody tr').should('have.length.at.least', 1);
  });

  // =========================
  // 2. UJIAN BORANG
  // =========================
  it('Ujian Borang: Tambah produk baru', () => {

    // Isi borang
    cy.get('#namaProduk').type('Produk Test');
    cy.get('#kategori').type('Elektronik');
    cy.get('#harga').type('100');

    // Submit borang
    cy.get('#productForm').submit();

    // Semak data muncul dalam jadual
    cy.get('tbody').should('contain', 'Produk Test');
    cy.get('tbody').should('contain', 'Elektronik');
    cy.get('tbody').should('contain', '100');

    // (Optional) semak console log jika guna console.log
    // cy.window().then((win) => {
    //   cy.spy(win.console, 'log').should('be.called');
    // });
  });

  // =========================
  // 3. UJIAN HAPUS
  // =========================
  it('Ujian Fungsi Hapus: Padam produk dari jadual', () => {

    // Pastikan ada sekurang-kurangnya satu row
    cy.get('tbody tr').then((rows) => {
      if (rows.length > 0) {
        // Klik butang hapus pertama
        cy.get('tbody tr').first().find('.btn-delete').click();

        // Semak row berkurang
        cy.get('tbody tr').should('have.length.lessThan', rows.length);
      }
    });

  });

});