var DataService = {
  _dataCache: null,
  
  fetchData: function(forceRefresh) {
    // Jika forceRefresh, hapus cache dulu
    if (forceRefresh) {
      this._dataCache = null;
    }
    
    // Jika ada cache dan tidak force refresh, kembalikan cache
    if (this._dataCache) {
      return Promise.resolve(this._dataCache);
    }
    
    return fetch('data/dataBahanAjar.json')
      .then(function(response) {
        if (!response.ok) {
          throw new Error('Gagal mengambil data');
        }
        return response.json();
      })
      .then(function(data) {
        DataService._dataCache = {
          dataPengguna: data.dataPengguna || [],
          upbjjList: data.upbjjList || [],
          kategoriList: data.kategoriList || [],
          pengirimanList: data.pengirimanList || [],
          paket: data.paket || [],
          dataBahanAjar: data.dataBahanAjar || [],
          dataTracking: data.dataTracking || {}
        };
        return DataService._dataCache;
      })
      .catch(function(error) {
        console.error('Error memuat data:', error);
        // Kembalikan null untuk menandakan error, jangan kembalikan data kosong
        return null;
      });
  },
  
  saveTrackingData: function(trackingData) {
    if (this._dataCache) {
      this._dataCache.dataTracking = trackingData;
    }
  },
  
  saveBahanAjarData: function(bahanAjarData) {
    if (this._dataCache) {
      this._dataCache.dataBahanAjar = bahanAjarData;
    }
  }
};

