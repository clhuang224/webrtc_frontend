<template>
  <div class="rxRoom"></div>
</template>

<script>
export default {
  name: "RxRoom",
  data() {
    return {
      roomData: this.$store.state.roomData,
      isTalking: false,
      isAnnotating: false,
      menuOpening: false
    };
  },
  methods: {
    talk() {},
    annotate() {}
  }
};
</script>
