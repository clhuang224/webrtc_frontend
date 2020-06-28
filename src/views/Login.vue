<template>
  <div class="login">
    <form class="form" @submit.prevent="login()">
      <div class="input">
        <input
          id="email"
          type="email"
          v-model="email"
          :class="{ hasValue: email !== '' }"
          required
        />
        <label for="email">{{ $t("email") }}</label>
      </div>
      <div class="input">
        <input
          id="password"
          type="password"
          v-model="password"
          :class="{ hasValue: password !== '' }"
          required
        />
        <label for="password">{{ $t("password") }}</label>
      </div>
      <input type="submit" class="button" :value="`${$t('login')}`" />
    </form>
    <aside class="aside">
      <span
        >{{ $t("ifHavingAccount") }}
        <router-link to="/register" tag="button">{{
          $t("CreateAnAcount")
        }}</router-link></span
      >
    </aside>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  name: "Login",
  data() {
    return {
      email: "",
      password: ""
    };
  },
  computed: {
    ...mapGetters(["isLogin", "isLoading", "loginResponse"])
  },
  methods: {
    login() {
      this.$store
        .dispatch("login", {
          email: this.email,
          password: this.password
        })
        .then(() => {
          alert(this.loginResponse.msg);
          if (this.isLogin == true) {
            this.$router.push("/");
            this.email = "";
            this.password = "";
          }
        });
    }
  }
};
</script>
<style lang="scss" scoped>
@import "../assets/scss/_variable.scss";
.login {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  @include font-size-regular;
  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
}
.form {
  .input {
    display: flex;
    align-items: center;
    border: 1px solid #aaa;
    border-radius: 5px;
    margin: 0.5em;
    width: 90%;
    position: relative;

    @include font-size-middle;
    &:focus-within {
      border-color: $accentColor;
      label {
        transform: translateY(-1.5em);
        background-color: #fff;
        color: $accentColor;
        font-size: 0.8em;
      }
    }
    input.hasValue ~ label {
      transform: translateY(-1.5em);
      background-color: #fff;
      font-size: 0.8em;
    }
    label {
      transition: 0.2s all;
      text-align: center;
      position: absolute;
      padding: 5px;
      left: 10px;
    }
    input {
      padding: 10px;
      border: none;
      background: transparent;
      width: 100%;
    }
  }
  .button {
    @include font-size-middle;
    @include button-primary;
  }
}
.aside {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-top: 20%;
  @include font-size-regular;
  button {
    @include font-size-regular;
    @include button-secondary;
    margin-top: 1em;
  }
}
</style>
<i18n>
{
  "tw": {
    "login" : "登入",
    "register" : "註冊",
    "email" : "信箱",
    "password" : "密碼",
    "ifHavingAccount" : "還沒有帳號嗎？",
    "CreateAnAcount" : "新建帳戶"
  },
  "en": {
    "login" : "Login",
    "register" : "Register",
    "email" : "Email",
    "password" : "Password",
    "ifHavingAccount" : "No account ?",
    "CreateAnAcount" : "Create an account"
  }
}
</i18n>
