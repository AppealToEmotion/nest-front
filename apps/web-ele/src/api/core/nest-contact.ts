import { nestRequestClient } from '#/api/request';

export interface ContactDetail {
  id: number;
  name: string;
  email: string;
  relationRole: string;
  phone: string;
  remark: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactListResult {
  list: ContactDetail[];
  total: number;
  page: number;
  size: number;
}

/**
 * 保存用户
 * @param user
 * @returns
 */
export async function saveContactApi(contact: ContactDetail) {
  return nestRequestClient.post('/contact', contact);
}
/**
 * 更新用户
 * @param id 用户ID
 * @param user 用户信息
 * @returns
 */
export async function updateContactApi(
  id: number,
  contact: Partial<ContactDetail>,
) {
  return nestRequestClient.post(`/contact/${id}`, contact);
}

/**
 * 获取所有用户
 * @returns
 */
export async function getAllContactsApi() {
  return nestRequestClient.get<ContactListResult>('/contact');
}
/**
 * 根据ID获取用户
 * @param id
 * @returns
 */
export async function getContactByIdApi(id: number) {
  return nestRequestClient.get<ContactDetail>(`/contact/${id}`);
}
/**
 * 根据ID删除用户
 * @param id
 * @returns
 */
export async function deleteContactById(id: number) {
  return nestRequestClient.delete(`/contact/${id}`);
}
