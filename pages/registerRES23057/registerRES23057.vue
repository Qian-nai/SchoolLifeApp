<template>
  <view class="container">
    <view class="header-area">
      <text class="header-title">注册新账号</text>
    </view>

    <view class="register-box">
      <!-- 手机号 -->
      <view class="field">
        <text class="label">手机号</text>
				<input
					class="input"
					type="number"
					placeholder="请输入手机号"
					v-model="phoneWangPengChao"
				/>
      </view>

      <!-- 验证码 -->
      <view class="field">
        <text class="label">验证码</text>
        <view style="display:flex; align-items:center;">
					<input
						class="input"
						style="flex:1; margin-right: 20rpx;"
						type="number"
						placeholder="请输入验证码"
						v-model="codeWangPengChao"
					/>
          <button
            class="code-button"
	            @click="sendCodeWangPengChao"
          >获取验证码</button>
        </view>
      </view>

      <!-- 密码 -->
      <view class="field">
        <text class="label">设置密码</text>
				<input
					class="input"
					type="password"
					placeholder="请输入密码"
					v-model="passwordWangPengChao"
				/>
      </view>

      <!-- 确认密码 -->
      <view class="field">
        <text class="label">确认密码</text>
				<input
					class="input"
					type="password"
					placeholder="请再次输入密码"
					v-model="confirmPasswordWangPengChao"
				/>
      </view>

			<button class="register-button" @click="registerWangPengChao">
        注册
      </button>
    </view>

    <view class="text-center">
      <text>已经有账号？</text>
	      <text style="color:#007AFF;" @click="goToLoginWangPengChao">返回登录</text>
    </view>
  </view>
</template>
<script>
export default {
	data() {
		return {
				phoneWangPengChao: '',
				passwordWangPengChao: '',
				confirmPasswordWangPengChao: '',
				codeWangPengChao: ''
		}
	},
	methods: {
			sendCodeWangPengChao() {
				if (!this.phoneWangPengChao) {
				uni.showToast({
					title: '请输入手机号',
					icon: 'none'
				})
				return
			}
			uni.request({
				url: 'http://127.0.0.1:4523/m1/7564997-7302586-default/user/sendCode',
				method: 'POST',
				header: {
					'Content-Type': 'application/json'
				},
				data: {
						phone: this.phoneWangPengChao
				},
				success: (res) => {
						console.log('发送验证码接口返回:', res.data)
						this.codeWangPengChao = res.data.data.code
				
					if (res.data.code === 0) {
						uni.showToast({
							title: '验证码发送成功',
							icon: 'success'
							
						})
					} else {
						uni.showToast({
							title: res.data.msg || '验证码发送失败',
							icon: 'none'
						})
					}
				},
				fail: (err) => {
					console.error('发送验证码接口调用失败:', err)
					uni.showToast({
						title: '网络错误',
						icon: 'none'
					})
				}
			})
			
			
		},
		// 注册逻辑
			registerWangPengChao() {
				if (!this.phoneWangPengChao || !this.passwordWangPengChao || !this.confirmPasswordWangPengChao) {
				uni.showToast({
					title: '请填写完整信息',
					icon: 'none'
				})
				return
			}

				if (this.passwordWangPengChao !== this.confirmPasswordWangPengChao) {
				uni.showToast({
					title: '两次输入的密码不一致',
					icon: 'none'
				})
				return
			}

			// 确认输入框里的东西
				console.log('将要发送的注册数据 WangPengChao:', {
					phone: this.phoneWangPengChao,
					password: this.passwordWangPengChao
			})

			uni.request({
				url: 'http://127.0.0.1:4523/m1/7564997-7302586-default/user/register',
				method: 'POST',
				header: {
					'Content-Type': 'application/json'
				},
				data: {
					
					phone: this.phoneWangPengChao,
					password: this.passwordWangPengChao
				},
				success: (res) => {
					console.log('注册接口返回 WangPengChao:', res.data)
					if (res.data.code === 0) {
						uni.showToast({
							title: '注册成功',
							icon: 'success'
						})

						setTimeout(() => {
							uni.redirectTo({
								url: '/pages/loginRES23057/loginRES23057?phone=' + this.phoneWangPengChao + '&password=' + this.passwordWangPengChao
							})
						}, 800)
					} else {
						uni.showToast({
							title: res.data.msg || '注册失败',
							icon: 'none'
						})
					}
				},
				fail: (err) => {
					console.error('注册接口调用失败 RES23057:', err)
					uni.showToast({
						title: '网络错误',
						icon: 'none'
					})
				}
			})
		},

		// 返回登录页
		goToLoginWangPengChao() {
			uni.navigateBack()
			
			
		},

		
		}
	}

</script>

<style scoped>
.container {
	padding: 40rpx;
}

.header-area {
	margin-top: 40rpx;
	margin-bottom: 30rpx;
	text-align: center;
}

.header-title {
	font-size: 36rpx;
	font-weight: bold;
}

.register-box {
	background-color: #ffffff;
	border-radius: 20rpx;
	padding: 40rpx;
	box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.06);
}

.field {
	margin-bottom: 30rpx;
}

.label {
	font-size: 26rpx;
	margin-bottom: 10rpx;
	display: block;
}

.input {
	width: 100%;
	padding: 20rpx;
	border-radius: 10rpx;
	border: 1rpx solid #cccccc;
	font-size: 28rpx;
}

.register-button {
	margin-top: 10rpx;
	width: 100%;
	padding: 20rpx;
	background-color: #007AFF;
	color: #ffffff;
	font-size: 28rpx;
	border-radius: 10rpx;
	border: none;
}

.text-center {
	margin-top: 30rpx;
	text-align: center;
	font-size: 26rpx;
}
</style>