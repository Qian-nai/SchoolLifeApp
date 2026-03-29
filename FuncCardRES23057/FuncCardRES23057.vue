<template>
  <view class="func-card" @click="$emit('click')">
    <image v-if="icon" :src="icon" class="icon" />
    <text class="title">{{ title }}</text>
    <text class="desc" v-if="desc">{{ desc }}</text>
  </view>
</template>

<script>
export default {
  name: 'FuncCardRES23057',
  // 外部
  props: {
    title: {
      type: String,
      default: ''
    },
    desc: {
      type: String,
      default: ''
    },
    icon: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.func-card {
  padding: 24rpx;
  border-radius: 16rpx;
  background: #ffffff;
  box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.05);
  margin-bottom: 20rpx;
}
.icon {
  width: 48rpx;
  height: 48rpx;
  margin-bottom: -10rpx;
}
.title {
  font-size: 32rpx;
  font-weight: 600;
  margin: 20rpx;
}
.desc {
  margin-top: 6rpx;
  font-size: 24rpx;
  color: #888;
}
</style>