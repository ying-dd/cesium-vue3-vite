/*
 * @Descripttion:
 * @Author: 笙痞
 * @Date: 2022-10-17 09:43:04
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-05-08 11:24:07
 */
import axios from "axios";
import { ElMessage } from "element-plus";
import { BASE_URL } from "@/common/constant"

const METHOD_TYPE = ["post", "put", "patch"];
const ERR_TYPE = {
  400: "错误的请求",
  401: "未授权，请重新登录",
  403: "拒绝访问",
  404: "请求错误,未找到该资源",
  405: "请求方法未允许",
  408: "请求超时",
  500: "服务器端出错",
  501: "网络未实现",
  502: "网络错误",
  503: "服务不可用",
  504: "网络超时",
  505: "http版本不支持该请求",
};

// 创建 axios 实例
const axiosInstance = axios.create({
  timeout: 10000, // 请求超时时间
  // baseURL: BASE_URL, // API 请求的默认前缀
});

const handleNetworkError = (errStatus) => {
  const errMes = ERR_TYPE[errStatus] || `其他连接错误 --${errStatus}`;
  ElMessage.error(errMes);
};

axiosInstance.interceptors.response.use(
  (response) => {
    if (response.status !== 200) {
      return Promise.reject(response.data);
    }
    return response;
  },
  (err) => {
    if (err.response) {
      handleNetworkError(err.response.status);
    } else {
      ElMessage.error(err.message || "网络连接异常，请检查网络");
    }
    return Promise.reject(err);
  }
);
/**
 *
 * @{query} Object	 统一get，post的传参键
 */
const request = (url, method, query, config = {}) => {
  const isPost = METHOD_TYPE.indexOf(method) > -1;
  return axiosInstance({
    url,
    method,
    params: isPost ? config.params : query,
    data: isPost ? query : undefined,
    ...config,
  }).then((result) => {
    return { res: result.data };
  });
};

export default request;
