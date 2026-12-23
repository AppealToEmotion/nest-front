import { nestRequestClient } from '#/api/request';

export interface UserDetail {
  id: number;
  username: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserListResult {
  list: UserDetail[];
  total: number;
  page: number;
  size: number;
}

/**
 * 保存用户
 * @param user
 * @returns
 */
export async function saveUserApi(user: UserDetail) {
  return nestRequestClient.post('/user', user);
}
/**
 * 更新用户
 * @param id 用户ID
 * @param user 用户信息
 * @returns
 */
export async function updateUserApi(id: number, user: Partial<UserDetail>) {
  return nestRequestClient.post(`/user/${id}`, user);
}

/**
 * 获取所有用户
 * @returns
 */
export async function getAllUsersApi() {
  return nestRequestClient.get<UserListResult>('/user');
}
/**
 * 根据ID获取用户
 * @param id
 * @returns
 */
export async function getUserByIdApi(id: number) {
  return nestRequestClient.get<UserDetail>(`/user/${id}`);
}
/**
 * 根据ID删除用户
 * @param id
 * @returns
 */
export async function deleteUserById(id: number) {
  return nestRequestClient.delete(`/user/${id}`);
}
