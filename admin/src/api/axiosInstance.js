import axios from "axios";

const axiosInstance = axios.create({

    baseURL: "http://localhost:8080/api",

    // Required so the httpOnly refresh-token cookie is sent/received.
    withCredentials: true

});

axiosInstance.interceptors.request.use((config) => {

    const token = localStorage.getItem("adminToken");

    if (token) {

        config.headers.Authorization = `Bearer ${token}`;

    }

    return config;

});

// Same silent-refresh pattern as the client app: on a 401, use the
// httpOnly cookie to get a fresh access token instead of forcing a
// re-login every 15 minutes.
let isRefreshing = false;
let pendingQueue = [];

const processQueue = (error, token = null) => {
    pendingQueue.forEach((p) => {
        if (error) p.reject(error);
        else p.resolve(token);
    });
    pendingQueue = [];
};

axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const isAuthRoute = originalRequest.url?.includes("/auth/login");

        if (error.response?.status === 401 && !originalRequest._retry && !isAuthRoute) {

            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    pendingQueue.push({ resolve, reject });
                }).then((token) => {
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return axiosInstance(originalRequest);
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const { data } = await axiosInstance.post("/auth/refresh-token");
                const newToken = data.data.accessToken;

                localStorage.setItem("adminToken", newToken);
                processQueue(null, newToken);

                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return axiosInstance(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                localStorage.removeItem("adminToken");
                localStorage.removeItem("adminUser");
                window.location.href = "/login";
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;
