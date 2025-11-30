Vue.component('ba-stock-table', {
  template: '#tpl-stock-table',
  props: ['bahanajar', 'upbjjlist', 'kategorilist'],
  data: function() {
    return {
      showForm: false,
      showEditForm: false,
      editIndex: -1,
      filterUpbjj: '',
      filterKategori: '',
      filterStok: 'semua',
      sortBy: 'judul',
      formBaru: {
        kode: '',
        judul: '',
        kategori: '',
        upbjj: '',
        lokasiRak: '',
        qty: 0,
        safety: 0,
        harga: 0,
        catatanHTML: ''
      },
      editForm: {
        kode: '',
        judul: '',
        kategori: '',
        upbjj: '',
        lokasiRak: '',
        qty: 0,
        safety: 0,
        harga: 0,
        catatanHTML: ''
      }
    };
  },
  computed: {
    upbjjList: function() {
      return this.upbjjlist || [];
    },
    kategoriList: function() {
      return this.kategorilist || [];
    },
    kategoriListFiltered: function() {
      if (this.filterUpbjj === '') {
        return this.kategorilist || [];
      } else {
        var kategoriFiltered = [];
        for (var j = 0; j < this.bahanajar.length; j++) {
          if (this.bahanajar[j].upbjj === this.filterUpbjj) {
            if (kategoriFiltered.indexOf(this.bahanajar[j].kategori) === -1) {
              kategoriFiltered.push(this.bahanajar[j].kategori);
            }
          }
        }
        return kategoriFiltered;
      }
    },
    filteredAndSorted: function() {
      var hasil = [];
      for (var i = 0; i < this.bahanajar.length; i++) {
        var item = this.bahanajar[i];
        var cocok = true;
        
        if (this.filterUpbjj !== '' && item.upbjj !== this.filterUpbjj) {
          cocok = false;
        }
        
        if (this.filterKategori !== '' && item.kategori !== this.filterKategori) {
          cocok = false;
        }
        
        if (this.filterStok === 'reorder') {
          if (item.qty >= item.safety && item.qty > 0) {
            cocok = false;
          }
        }
        
        if (cocok) {
          hasil.push(item);
        }
      }
      
      if (this.sortBy === 'judul') {
        hasil.sort(function(a, b) {
          if (a.judul < b.judul) return -1;
          if (a.judul > b.judul) return 1;
          return 0;
        });
      } else if (this.sortBy === 'qty') {
        hasil.sort(function(a, b) {
          return b.qty - a.qty;
        });
      } else if (this.sortBy === 'harga') {
        hasil.sort(function(a, b) {
          return (b.harga || 0) - (a.harga || 0);
        });
      }
      
      return hasil;
    }
  },
  methods: {
    updateKategoriFilter: function() {
      this.filterKategori = '';
    },
    resetFilter: function() {
      this.filterUpbjj = '';
      this.filterKategori = '';
      this.filterStok = 'semua';
      this.sortBy = 'judul';
    },
    tambahBahanAjar: function() {
      var baru = {
        kode: this.formBaru.kode,
        judul: this.formBaru.judul,
        kategori: this.formBaru.kategori,
        upbjj: this.formBaru.upbjj,
        lokasiRak: this.formBaru.lokasiRak,
        qty: this.formBaru.qty,
        safety: this.formBaru.safety,
        harga: this.formBaru.harga,
        catatanHTML: this.formBaru.catatanHTML
      };
      this.bahanajar.push(baru);
      this.$emit('update-bahan-ajar', this.bahanajar);
      DataService.saveBahanAjarData(this.bahanajar);
      this.resetForm();
      alert('Bahan ajar berhasil ditambahkan');
    },
    resetForm: function() {
      this.formBaru = {
        kode: '',
        judul: '',
        kategori: '',
        upbjj: '',
        lokasiRak: '',
        qty: 0,
        safety: 0,
        harga: 0,
        catatanHTML: ''
      };
      this.showForm = false;
    },
    editItem: function(index) {
      var item = this.filteredAndSorted[index];
      var realIndex = this.bahanajar.indexOf(item);
      this.editIndex = realIndex;
      this.editForm = {
        kode: item.kode,
        judul: item.judul,
        kategori: item.kategori,
        upbjj: item.upbjj,
        lokasiRak: item.lokasiRak,
        qty: item.qty,
        safety: item.safety,
        harga: item.harga || 0,
        catatanHTML: item.catatanHTML
      };
      this.showEditForm = true;
    },
    simpanEdit: function() {
      this.bahanajar[this.editIndex].kode = this.editForm.kode;
      this.bahanajar[this.editIndex].judul = this.editForm.judul;
      this.bahanajar[this.editIndex].kategori = this.editForm.kategori;
      this.bahanajar[this.editIndex].upbjj = this.editForm.upbjj;
      this.bahanajar[this.editIndex].lokasiRak = this.editForm.lokasiRak;
      this.bahanajar[this.editIndex].qty = this.editForm.qty;
      this.bahanajar[this.editIndex].safety = this.editForm.safety;
      this.bahanajar[this.editIndex].harga = this.editForm.harga;
      this.bahanajar[this.editIndex].catatanHTML = this.editForm.catatanHTML;
      
      this.$parent.updateBahanAjar(this.bahanajar);
      
      this.$emit('update-bahan-ajar', this.bahanajar);
      DataService.saveBahanAjarData(this.bahanajar);
      this.batalEdit();
      alert('Data berhasil diupdate');
    },
    batalEdit: function() {
      this.showEditForm = false;
      this.editIndex = -1;
    },
    hapusItem: function(index) {
      if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        var item = this.filteredAndSorted[index];
        var realIndex = this.bahanajar.indexOf(item);
        this.bahanajar.splice(realIndex, 1);
        this.$emit('update-bahan-ajar', this.bahanajar);
        DataService.saveBahanAjarData(this.bahanajar);
        alert('Data berhasil dihapus');
      }
    },
    formatCurrency: function(harga) {
      if (!harga) return 'Rp 0';
      return 'Rp ' + harga.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    },
    formatQty: function(qty) {
      if (qty === undefined || qty === null) return '0 buah';
      return qty + ' buah';
    }
  },
  watch: {
    filterUpbjj: function() {
      if (this.filterUpbjj === '') {
        this.filterKategori = '';
      }
    },
    formBaru: {
      handler: function() {
        if (this.formBaru.qty < 0) {
          this.formBaru.qty = 0;
        }
        if (this.formBaru.safety < 0) {
          this.formBaru.safety = 0;
        }
        if (this.formBaru.harga < 0) {
          this.formBaru.harga = 0;
        }
      },
      deep: true
    }
  }
});

