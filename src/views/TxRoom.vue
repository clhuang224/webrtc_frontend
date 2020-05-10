<template>
  <div class="txRoom"></div>
</template>

<script>
export default {
  name: "TxRoom",
  data() {
    return {
      roomData: this.$store.state.roomData,
      shareScreen: true,
      mute: false,
      menuOpening: false
    };
  },
  methods: {
    updateRoom() {},
    leaveRoom() {},
    checkParticipants() {}
  }
};
</script>
