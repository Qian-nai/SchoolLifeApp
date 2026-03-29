<template>
	<view class="content">
		<image class="logo" src="/static/app/app图标.png"></image>
		<view class="text-area">
			<text class="title">{{ titleRES23057 }}</text>
		</view>
		<view class="text-area">
			<text class="title2">{{ ENtitleRES23057 }}</text>
		</view>
	</view>
	<view class="button-area">
		<button @click="enter" type="primary">进入</button>
	</view>
</template>

<script>
export default {
	data() {
		return {
			titleRES23057: '欢迎来到校园生活服务平台',
			ENtitleRES23057: 'Welcome to the Campus Life Service APP'
		}
	},
	onLoad() {

	},
	methods: {
		enter() {
			console.log('点击按钮进入首页')
			uni.switchTab({
				url: '/pages/index/indexRES23057/indexRES23057'
			});
		}
	}
}
</script>

<style>
.content {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}

.logo {
	height: 300rpx;
	width: 300rpx;
	margin-top: 200rpx;
	margin-left: auto;
	margin-right: auto;
	margin-bottom: 50rpx;
}

.text-area {
	display: flex;
	justify-content: center;
}

.title {
	font-size: 36rpx;
	color: #8f8f94;
}

.title2 {
	font-size: 28rpx;
	color: #8f8f94;
	margin-top: 20rpx;
}

.button-area {
	display: flex;
	justify-content: center;
	margin-top: 100rpx;
}
</style>
