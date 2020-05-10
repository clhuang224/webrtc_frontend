<template>
  <div class="login">
    <input
      type="text"
      :placeholder="`${$t('enter', { item: $t('username') })}`"
      v-model="username"
    />
    <input
      type="password"
      :placeholder="`${$t('enter', { item: $t('password') })}`"
      v-model="password"
    />
    <button>{{ $t("login") }}</button>
    <span>{{ $t("ifHavingAccount") }}</span>
    <button>{{ $t("register") }}</button>
  </div>
</template>

<script>
export default {
  name: "Login",
  data() {
    return {
      username: "",
      password: "",
    };
  },
  methods: {
    login() {
      this.$store.dispatch("login", {
        username: this.username,
        password: this.password,
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.login {
  display: flex;
}
</style>
<i18n>
{
  "tw": {
    "login" : "登入",
    "register" : "註冊",
    "enter" : "請輸入{item}",
    "username" : "帳號",
    "password" : "密碼",
    "ifHavingAccount" : "還沒有帳號嗎？"
  },
  "en": {
    "login" : "login",
    "register" : "register",
    "enter" : "Enter your {item}",
    "username" : "username",
    "password" : "password",
    "ifHavingAccount" : "No account ?"
  }
}
</i18n>
