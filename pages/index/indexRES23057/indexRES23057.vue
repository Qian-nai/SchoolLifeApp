<template>
	<view class="box">
		<swiper indicator-dots="true" autoplay="true" interval="3000" duration="500" class="swiper-box">
			<swiper-item>
				<image src="/static/school/0fb8fe56f06ed4e5d2f2068a4994a1.jpg" class="slide-image" mode="aspectFill"></image>
			</swiper-item>
			<swiper-item>
				<image src="/static/school/1459738577c87d5925e80bef7c41cc.jpg" class="slide-image" mode="aspectFill"></image>
			</swiper-item>
			<swiper-item>
				<image src="/static/school/37a9f1b1c8e0976f42130066d49800.jpg" class="slide-image" mode="aspectFill"></image>
			</swiper-item>
			<swiper-item>
				<image src="/static/school/7b6bdb85b4c37b46873252183f1c5f.jpg" class="slide-image" mode="aspectFill"></image>
			</swiper-item>
			<swiper-item>
				<image src="/static/school/844b52aee697ca64232b4dde5cdc3c.jpg" class="slide-image" mode="aspectFill"></image>
			</swiper-item>
		</swiper>
	</view>
	<view style="margin: 20rpx;">
		<FuncCardRES23057
			title="校园资讯"
			desc="获取最新的校园新闻和通知"
			icon="/static/icons/icon_jvjud51bmpq/calendar.png"
			@click="goToNewsWangPengChao"
		/>
	</view>
	<view style="margin: 20rpx;">
		<FuncCardRES23057
			title="个人中心"
			desc="管理您的个人信息和设置"
			icon="/static/icons/icon_jvjud51bmpq/smile.png"
			@click="goToProfileWangPengChao"
		/>
	</view>
	
</template>

<script>
import FuncCardRES23057 from '@/FuncCardRES23057/FuncCardRES23057.vue'

export default {
  components: {
    FuncCardRES23057
  },
  data() {
    return {}
  },
  methods: {
	goToProfileWangPengChao() {
	  uni.switchTab({
		url: '/pages/profileRES23057/profileRES23057'
	  })
	},
    goToNewsWangPengChao() {
      uni.switchTab({
        url: '/pages/newsRES23057/newsRES23057'
      })
    }
  }
}
</script>

<style>
	.box {
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 10rpx;
	}
	.swiper-box {
		width: 100%;
		height: 400rpx;
		border-radius: 20rpx;
		overflow: hidden;
	}
	.slide-image {
		width: 100%;
		height: 100%;
		display: block;
	}
</style>
