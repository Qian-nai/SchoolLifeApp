"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      phoneWangPengChao: "",
      passwordWangPengChao: "",
      confirmPasswordWangPengChao: "",
      codeWangPengChao: ""
    };
  },
  methods: {
    sendCodeWangPengChao() {
      if (!this.phoneWangPengChao) {
        common_vendor.index.showToast({
          title: "请输入手机号",
          icon: "none"
        });
        return;
      }
      common_vendor.index.request({
        url: "http://127.0.0.1:4523/m1/7564997-7302586-default/user/sendCode",
        method: "POST",
        header: {
          "Content-Type": "application/json"
        },
        data: {
          phone: this.phoneWangPengChao
        },
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/registerRES23057/registerRES23057.vue:99", "发送验证码接口返回:", res.data);
          this.codeWangPengChao = res.data.data.code;
          if (res.data.code === 0) {
            common_vendor.index.showToast({
              title: "验证码发送成功",
              icon: "success"
            });
          } else {
            common_vendor.index.showToast({
              title: res.data.msg || "验证码发送失败",
              icon: "none"
            });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/registerRES23057/registerRES23057.vue:116", "发送验证码接口调用失败:", err);
          common_vendor.index.showToast({
            title: "网络错误",
            icon: "none"
          });
        }
      });
    },
    // 注册逻辑
    registerWangPengChao() {
      if (!this.phoneWangPengChao || !this.passwordWangPengChao || !this.confirmPasswordWangPengChao) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (this.passwordWangPengChao !== this.confirmPasswordWangPengChao) {
        common_vendor.index.showToast({
          title: "两次输入的密码不一致",
          icon: "none"
        });
        return;
      }
      common_vendor.index.__f__("log", "at pages/registerRES23057/registerRES23057.vue:145", "将要发送的注册数据 WangPengChao:", {
        phone: this.phoneWangPengChao,
        password: this.passwordWangPengChao
      });
      common_vendor.index.request({
        url: "http://127.0.0.1:4523/m1/7564997-7302586-default/user/register",
        method: "POST",
        header: {
          "Content-Type": "application/json"
        },
        data: {
          phone: this.phoneWangPengChao,
          password: this.passwordWangPengChao
        },
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/registerRES23057/registerRES23057.vue:162", "注册接口返回 WangPengChao:", res.data);
          if (res.data.code === 0) {
            common_vendor.index.showToast({
              title: "注册成功",
              icon: "success"
            });
            setTimeout(() => {
              common_vendor.index.redirectTo({
                url: "/pages/loginRES23057/loginRES23057?phone=" + this.phoneWangPengChao + "&password=" + this.passwordWangPengChao
              });
            }, 800);
          } else {
            common_vendor.index.showToast({
              title: res.data.msg || "注册失败",
              icon: "none"
            });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/registerRES23057/registerRES23057.vue:182", "注册接口调用失败 RES23057:", err);
          common_vendor.index.showToast({
            title: "网络错误",
            icon: "none"
          });
        }
      });
    },
    // 返回登录页
    goToLoginWangPengChao() {
      common_vendor.index.navigateBack();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.phoneWangPengChao,
    b: common_vendor.o(($event) => $data.phoneWangPengChao = $event.detail.value),
    c: $data.codeWangPengChao,
    d: common_vendor.o(($event) => $data.codeWangPengChao = $event.detail.value),
    e: common_vendor.o((...args) => $options.sendCodeWangPengChao && $options.sendCodeWangPengChao(...args)),
    f: $data.passwordWangPengChao,
    g: common_vendor.o(($event) => $data.passwordWangPengChao = $event.detail.value),
    h: $data.confirmPasswordWangPengChao,
    i: common_vendor.o(($event) => $data.confirmPasswordWangPengChao = $event.detail.value),
    j: common_vendor.o((...args) => $options.registerWangPengChao && $options.registerWangPengChao(...args)),
    k: common_vendor.o((...args) => $options.goToLoginWangPengChao && $options.goToLoginWangPengChao(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e7c42f2e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/registerRES23057/registerRES23057.js.map
