import type { UserInfo } from '@vben/types';

import { requestClient } from '#/api/request';

export interface UserDetail {
  id: number;
  username: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * 获取用户信息
 */
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>('/user/info');
}
/**
 * 保存用户
 * @param user
 * @returns
 */
export async function saveUserApi(user: UserDetail) {
  return requestClient.post('/nest/user', user);
}
/**
 * 更新用户
 * @param id 用户ID
 * @param user 用户信息
 * @returns
 */
export async function updateUserApi(id: number, user: UserDetail) {
  return requestClient.post(`/nest/user/${id}`, user);
}

/**
 * 获取所有用户
 * @returns
 */
export async function getAllUsersApi() {
  return requestClient.get<UserDetail[]>('/nest/user');
}
/**
 * 根据ID获取用户
 * @param id
 * @returns
 */
export async function getUserByIdApi(id: number) {
  return requestClient.get<UserDetail>(`/nest/user/${id}`);
}
/**
 * 根据ID删除用户
 * @param id
 * @returns
 */
export async function deleteUserById(id: number) {
  return requestClient.delete(`/nest/user/${id}`);
}
