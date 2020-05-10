<template>
  <div class="rxSetting"></div>
</template>

<script>
export default {
  name: "RxSetting",
  data() {
    return {
      userData: this.$store.state.userData,
      roomId: "",
      password: ""
    };
  },
  methods: {
    submit() {}
  }
};
</script>
