"use strict";
const common_vendor = require("./common/vendor.js");
const _sfc_main = {
  name: "FuncCardRES23057",
  // 外部
  props: {
    title: {
      type: String,
      default: ""
    },
    desc: {
      type: String,
      default: ""
    },
    icon: {
      type: String,
      default: ""
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $props.icon
  }, $props.icon ? {
    b: $props.icon
  } : {}, {
    c: common_vendor.t($props.title),
    d: $props.desc
  }, $props.desc ? {
    e: common_vendor.t($props.desc)
  } : {}, {
    f: common_vendor.o(($event) => _ctx.$emit("click"))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-899106da"]]);
exports.MiniProgramPage = MiniProgramPage;
//# sourceMappingURL=../.sourcemap/mp-weixin/FuncCardRES23057.js.map
