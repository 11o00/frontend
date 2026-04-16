import { createSSRApp } from "vue";
import { createPinia } from 'pinia';
import App from "./App.vue";
import { setupInterceptor } from './utils/interceptor';

// 初始化路由拦截器
setupInterceptor();

export function createApp() {
	const app = createSSRApp(App);
	const pinia = createPinia();
	
	app.use(pinia);
	
	return {
		app,
		Pinia: pinia
	};
}
