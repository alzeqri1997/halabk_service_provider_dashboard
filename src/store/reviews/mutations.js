export default {
  setReviews: (state, data) => {
    console.log('[mutation] setReviews', data);
    state.allReviews = data.content;
    state.totalReviews = {
      totalItems: data.total,
      totalPages: data.last_page,
      rateAverage: data.rate_avg,
      rates: data.rates,
    };
  },
  deleteOneReview: (state, data) => {
    let index = state.allReviews.findIndex((review) => review.id == data);
    if (index > -1) {
      state.allReviews.splice(index, 1);
    }
  },
};
