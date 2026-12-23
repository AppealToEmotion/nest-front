<script lang="ts" setup>
import type { UserDetail } from '#/api/core/nest-user';

import { onMounted, ref } from 'vue';

import {
  ElButton,
  ElMessage,
  ElMessageBox,
  ElTable,
  ElTableColumn,
} from 'element-plus';

import { deleteUserById, getAllUsersApi } from '#/api/core/nest-user';

import UserFormDialog from './user-form-dialog.vue';

const tableData = ref<UserDetail[]>([]);

const dialogVisible = ref(false);

const editingUser = ref<null | UserDetail>(null);

async function loadData() {
  const result = await getAllUsersApi();
  tableData.value = result.list;
}

onMounted(async () => {
  await loadData();
});

function handleCreate() {
  editingUser.value = null;
  dialogVisible.value = true;
}

function handleEdit(row: UserDetail) {
  editingUser.value = row;
  dialogVisible.value = true;
}

async function handleDelete(row: UserDetail) {
  try {
    await ElMessageBox.confirm(
      `确定删除用户「${row.username}」吗？`,
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      },
    );
  } catch {
    return;
  }
  await deleteUserById(row.id);
  ElMessage.success('删除成功');
  await loadData();
}

function handleSuccess() {
  dialogVisible.value = false;
  loadData();
}
</script>

<template>
  <div class="p-5">
    <div class="mb-3">
      <ElButton type="primary" @click="handleCreate">新增用户</ElButton>
    </div>
    <ElTable :data="tableData" style="width: 100%">
      <ElTableColumn prop="id" label="id" width="180" />
      <ElTableColumn prop="username" label="姓名" width="180" />
      <ElTableColumn prop="email" label="邮箱" />
      <ElTableColumn prop="createdAt" label="创建时间" />
      <ElTableColumn prop="updatedAt" label="更新时间" />
      <ElTableColumn label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <ElButton link type="primary" @click="handleEdit(row as UserDetail)">
            编辑
          </ElButton>
          <ElButton link type="danger" @click="handleDelete(row as UserDetail)">
            删除
          </ElButton>
        </template>
      </ElTableColumn>
    </ElTable>

    <UserFormDialog
      v-model:visible="dialogVisible"
      :user="editingUser"
      @success="handleSuccess"
    />
  </div>
</template>
