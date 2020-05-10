<template>
  <div class="txSetting"></div>
</template>

<script>
export default {
  name: "TxSetting",
  data() {
    return {
      passwordDisabled: true,
      password: "",
      shareScreen: true,
      mute: false
    };
  },
  computed: {
    userData() {
      return this.$store.state.userData;
    }
  },
  methods: {
    submit() {}
  }
};
</script>
