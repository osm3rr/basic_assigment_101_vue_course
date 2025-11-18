const app = Vue.createApp({
  data() {
    return {
        myName: 'Osm3rr',
        myAge: 42,
        vueImageUrl: 'https://vuejs.org/images/logo.png',
      };
  },
  methods: {
    calculateAgeInFiveYears() {
        return this.myAge + 5;
    },
    randomNumber() {
        return Math.round( Math.random()*5 );
    }
  }
});

app.mount('#assignment');