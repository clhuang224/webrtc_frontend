<template>
  <div class="home"></div>
</template>

<script>
export default {
  name: "Home",
  computed: {
    userData() {
      return this.$store.state.userData;
    }
  },
  methods: {
    logout() {}
  }
};
</script>
