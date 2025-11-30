var app = new Vue({
  el: '#app',
  data: {
    tab: 'stok', // 'stok' | 'tracking' | 'order'
    state: {
      stok: [],
      tracking: {},
      paket: [],
      pengirimanList: [],
      upbjjList: [],
      kategoriList: []
    }
  },
  methods: {
    handleNewDO: function(doBaru) {
      Vue.set(this.state.tracking, doBaru.noDO, doBaru);
      DataService.saveTrackingData(this.state.tracking);
      // Switch ke tab tracking setelah tambah DO
      this.tab = 'tracking';
    },
    tambahPerjalanan: function(noDO, perjalananBaru) {
      if (this.state.tracking[noDO] && this.state.tracking[noDO].perjalanan) {
        this.state.tracking[noDO].perjalanan.push(perjalananBaru);
        // Paksa update reaktif
        Vue.set(this.state.tracking, noDO, this.state.tracking[noDO]);
        DataService.saveTrackingData(this.state.tracking);
      }
    },
    updateBahanAjar: function(newData) {
      this.state.stok = newData;
      DataService.saveBahanAjarData(newData);
    },
    logout: function() {
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userName');
    }
  },
  mounted: function() {
    var self = this;
    DataService.fetchData().then(function(data) {
      self.state.stok = data.dataBahanAjar ? data.dataBahanAjar.slice() : [];
      self.state.tracking = data.dataTracking || {};
      self.state.paket = data.paket || [];
      self.state.pengirimanList = data.pengirimanList || [];
      self.state.upbjjList = data.upbjjList || [];
      self.state.kategoriList = data.kategoriList || [];
    });
  }
});

