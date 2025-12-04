export default {
  setPackages: (state, data) => {
    console.log('setPackages', data);
    state.allPackages = data.data;
    state.totalPackages = {
      totalItems: data.total,
      totalPages: data.last_page,
    };
  },
  setPackageDetails: (state, data) => {
    state.packageDetails = data;
  },
};
