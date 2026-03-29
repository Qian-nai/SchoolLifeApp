"use strict";
const common_vendor = require("../../../common/vendor.js");
const common_assets = require("../../../common/assets.js");
const FuncCardRES23057 = () => "../../../FuncCardRES23057/FuncCardRES230572.js";
const _sfc_main = {
  components: {
    FuncCardRES23057
  },
  data() {
    return {};
  },
  methods: {
    goToProfileWangPengChao() {
      common_vendor.index.switchTab({
        url: "/pages/profileRES23057/profileRES23057"
      });
    },
    goToNewsWangPengChao() {
      common_vendor.index.switchTab({
        url: "/pages/newsRES23057/newsRES23057"
      });
    }
  }
};
if (!Array) {
  const _component_FuncCardRES23057 = common_vendor.resolveComponent("FuncCardRES23057");
  _component_FuncCardRES23057();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: common_assets._imports_1,
    c: common_assets._imports_2,
    d: common_assets._imports_3,
    e: common_assets._imports_4,
    f: common_vendor.o($options.goToNewsWangPengChao),
    g: common_vendor.p({
      title: "校园资讯",
      desc: "获取最新的校园新闻和通知",
      icon: "/static/icons/icon_jvjud51bmpq/calendar.png"
    }),
    h: common_vendor.o($options.goToProfileWangPengChao),
    i: common_vendor.p({
      title: "个人中心",
      desc: "管理您的个人信息和设置",
      icon: "/static/icons/icon_jvjud51bmpq/smile.png"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/index/indexRES23057/indexRES23057.js.map
