"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      titleRES23057: "欢迎来到校园生活服务平台",
      ENtitleRES23057: "Welcome to the Campus Life Service APP"
    };
  },
  onLoad() {
  },
  methods: {
    enter() {
      common_vendor.index.__f__("log", "at pages/Welcome/WelcomeRES23057.vue:29", "点击按钮进入首页");
      common_vendor.index.switchTab({
        url: "/pages/index/indexRES23057/indexRES23057"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.t($data.titleRES23057),
    c: common_vendor.t($data.ENtitleRES23057),
    d: common_vendor.o((...args) => $options.enter && $options.enter(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/Welcome/WelcomeRES23057.js.map
