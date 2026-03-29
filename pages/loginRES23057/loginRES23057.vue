<template>
	<view class="container">
		<view class="text-center">
			<view class="header-area">
				<image src="/static/app/app图标.png" class="logo"></image>
				<text class="header-title">校园生活服务平台</text>
			</view>
		</view>

		<view class="login-box">
			<text class="login-title">用户登录</text>
			<input class="input-field" type="number" placeholder="请输入手机号" v-model="phoneWangPengChao"></input>
			<view class="password-row">
				<input class="input-field" :type="passwordVisibleWangPengChao ? 'text' : 'password'" placeholder="请输入密码"
					v-model="passwordWangPengChao"></input>
				<uni-icons class="password-icon" size="28" type="eye-slash-filled" color="#888888"
					@click="togglePasswordVisibleWangPengChao"></uni-icons>
			</view>
			<button class="login-button" @click="loginWangPengChao">登录</button>
		</view>

		<view class="text-center" style="margin-top: 40rpx;">
			<text>还没有账号？</text>
			<text style="color: #007AFF; cursor: pointer;" @click="goToRegisterWangPengChao">注册新账号</text>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			phoneWangPengChao: '',      // 手机号 
			passwordWangPengChao: '',    // 密码
			passwordVisibleWangPengChao: false // 是否显示明文密码
		}
	},
	onLoad(options) {
		// 自动填充手机号
		if (options && options.phone) {
			this.phoneWangPengChao = options.phone
		}
		// 自动填充密码
		if (options && options.password) {
			this.passwordWangPengChao = options.password
		}
	},
	methods: {
		togglePasswordVisibleWangPengChao() {
			this.passwordVisibleWangPengChao = !this.passwordVisibleWangPengChao
		},

		loginWangPengChao() {
			if (!this.phoneWangPengChao || !this.passwordWangPengChao) {
				uni.showToast({
					title: '请输入手机号和密码',
					icon: 'none'
				})
				return
			}

			uni.request({
				url: 'http://127.0.0.1:4523/m1/7564997-7302586-default/user/login', // 和 Apifox 中保持一致
				
				method: 'POST',
				header: {
					'Content-Type': 'application/json'
				},
				data: {
					//
					phone: this.phoneWangPengChao,
					password: this.passwordWangPengChao
				},
				success: (res) => {
					console.log('登录接口返回 WangPengChao:', res.data)
					if (res.data.code === 0) {
						uni.showToast({
							title: '登录成功',
							icon: 'success'
						})


						// 跳转到欢迎页
						uni.reLaunch({
							url: '/pages/Welcome/WelcomeRES23057'
						})
					} else {
						uni.showToast({
							title: res.data.msg || '登录失败',
							icon: 'none'
						})
					}
				},
				fail: (err) => {
					console.error('登录接口调用失败 WangPengChao:', err)
					uni.showToast({
						title: '网络错误',
						icon: 'none'
					})
				}
			})
		},

		goToRegisterWangPengChao() {
			uni.navigateTo({
				url: '/pages/registerRES23057/registerRES23057'
			})
		}
	}
}
</script>

<style>
.container {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	height: 60vh;

}

.login-box {
	width: 80%;
	padding: 40rpx;
	background-color: #fefeff;
	border-radius: 20rpx;
	box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.login-title {
	font-size: 36rpx;
	font-weight: bold;
	margin-bottom: 30rpx;
	text-align: center;
}

.input-field {
	width: 87%;
	padding: 20rpx;
	margin-bottom: 20rpx;
	margin-top: 10rpx;
	border: 1rpx solid #cccccc;
	border-radius: 10rpx;
	font-size: 28rpx;

}

/* .password-row {
		flex-direction: row;
		align-items: center;
	} */
/* .password-input {
      flex: 1;
      margin-right: 10rpx;
    } */
.password-icon {
	position: absolute;
	right: 45rpx;
	/* top: 510rpx; */
	top: 44%;
}


.login-button {
	width: 100%;
	padding: 20rpx;
	background-color: #007AFF;
	color: #ffffff;
	font-size: 28rpx;
	border: none;
	border-radius: 10rpx;
	cursor: pointer;
}

.text-center {
	text-align: center;
}

.header-area {
	margin-top: 80rpx;
	padding: 40rpx 0;
	margin-bottom: 10rpx;
}

.header-title {

	font-size: 32rpx;
	font-weight: bold;
}

.logo {
	height: 150rpx;
	width: 150rpx;
	margin-bottom: 20rpx;
	
	display: block;
	margin-left: auto;
	margin-right: auto;
}
</style>
