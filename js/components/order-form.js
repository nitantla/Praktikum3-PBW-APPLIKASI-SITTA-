Vue.component('order-form', {
  template: '#tpl-order-form',
  props: ['paket', 'pengirimanlist', 'trackingdata'],
  data: function() {
    return {
      formDO: {
        nim: '',
        nama: '',
        ekspedisi: '',
        paket: '',
        tanggalKirim: ''
      },
      paketDetail: null
    };
  },
  computed: {
    pengirimanList: function() {
      return this.pengirimanlist || [];
    },
    nomorDOBaru: function() {
      var tahun = new Date().getFullYear();
      var maxSeq = 0;
      var trackingData = this.trackingdata || {};
      for (var key in trackingData) {
        if (key && key.startsWith('DO' + tahun + '-')) {
          var parts = key.split('-');
          if (parts.length >= 2) {
            var seq = parseInt(parts[parts.length - 1]) || 0;
            if (seq > maxSeq) {
              maxSeq = seq;
            }
          }
        }
      }
      var seqBaru = maxSeq + 1;
      var seqStr = seqBaru.toString().padStart(4, '0');
      return 'DO' + tahun + '-' + seqStr;
    },
    totalHarga: function() {
      if (this.paketDetail) {
        return this.paketDetail.harga;
      }
      return 0;
    }
  },
  methods: {
    updatePaketDetail: function() {
      if (this.formDO.paket === '') {
        this.paketDetail = null;
        return;
      }
      for (var i = 0; i < this.paket.length; i++) {
        if (this.paket[i].kode === this.formDO.paket) {
          this.paketDetail = this.paket[i];
          break;
        }
      }
    },
    formatCurrency: function(harga) {
      if (!harga) return 'Rp 0';
      return 'Rp ' + harga.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    },
    formatTanggalIndonesia: function(tanggal) {
      if (!tanggal) return '';
      var date = new Date(tanggal + 'T00:00:00');
      if (isNaN(date.getTime())) {
        date = new Date(tanggal);
      }
      var bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
      return date.getDate() + ' ' + bulan[date.getMonth()] + ' ' + date.getFullYear();
    },
    tambahDO: function() {
      if (!this.paketDetail) {
        alert('Pilih paket terlebih dahulu');
        return;
      }
      
      if (!this.formDO.nim || !this.formDO.nama || !this.formDO.ekspedisi) {
        alert('Lengkapi semua field yang wajib diisi');
        return;
      }
      
      var noDO = this.nomorDOBaru;
      var tanggal = this.formDO.tanggalKirim;
      if (!tanggal) {
        var now = new Date();
        var year = now.getFullYear();
        var month = (now.getMonth() + 1).toString().padStart(2, '0');
        var day = now.getDate().toString().padStart(2, '0');
        tanggal = year + '-' + month + '-' + day;
      }
      
      var doBaru = {
        noDO: noDO,
        nim: this.formDO.nim,
        nama: this.formDO.nama,
        status: 'Diproses',
        ekspedisi: this.formDO.ekspedisi,
        tanggalKirim: tanggal,
        paket: this.formDO.paket,
        total: this.paketDetail.harga,
        perjalanan: [
          {
            waktu: tanggal + ' 08:00:00',
            keterangan: 'Penerimaan di Loket. Pengirim: Universitas Terbuka'
          }
        ]
      };
      
      this.$emit('tambah-do', doBaru);
      alert('Delivery Order berhasil ditambahkan dengan nomor: ' + noDO);
      this.resetFormDO();
    },
    resetFormDO: function() {
      this.formDO = {
        nim: '',
        nama: '',
        ekspedisi: '',
        paket: '',
        tanggalKirim: ''
      };
      this.paketDetail = null;
      // Reset tanggal ke hari ini
      var now = new Date();
      var year = now.getFullYear();
      var month = (now.getMonth() + 1).toString().padStart(2, '0');
      var day = now.getDate().toString().padStart(2, '0');
      this.formDO.tanggalKirim = year + '-' + month + '-' + day;
    }
  },
  watch: {
    'formDO.paket': function() {
      this.updatePaketDetail();
    }
  },
  mounted: function() {
    var now = new Date();
    var year = now.getFullYear();
    var month = (now.getMonth() + 1).toString().padStart(2, '0');
    var day = now.getDate().toString().padStart(2, '0');
    this.formDO.tanggalKirim = year + '-' + month + '-' + day;
  }
});
