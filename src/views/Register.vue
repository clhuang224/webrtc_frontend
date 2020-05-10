<template>
  <div class="register"></div>
</template>

<script>
export default {
  name: "Register",
  data() {
    return {
      username: "",
      password: ""
    };
  },
  methods: {
    register() {
      this.$store.dispatch("register", {
        username: this.username,
        password: this.password
      });
    }
  }
};
</script>
