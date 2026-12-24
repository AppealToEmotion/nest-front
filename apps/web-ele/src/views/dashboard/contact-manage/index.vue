<script lang="ts" setup>
import type { ContactDetail } from '#/api/core/nest-contact';

import { onMounted, ref } from 'vue';

import {
  ElButton,
  ElEmpty,
  ElMessage,
  ElMessageBox,
  ElTable,
  ElTableColumn,
} from 'element-plus';

import { deleteContactById, getAllContactsApi } from '#/api/core/nest-contact';

import ContactFormDialog from './contact-form-dialog.vue';

const tableData = ref<ContactDetail[]>([]);

const loading = ref(false);

const dialogVisible = ref(false);

const editingContact = ref<ContactDetail | null>(null);

function formatDateTime(value: Date | string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '-';
  }
  const pad = (num: number) => String(num).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

async function loadData() {
  loading.value = true;
  try {
    const result = await getAllContactsApi();
    tableData.value = result.list;
  } finally {
    loading.value = false;
  }
}

onMounted(async () => {
  await loadData();
});

function handleCreate() {
  editingContact.value = null;
  dialogVisible.value = true;
}

function handleEdit(row: ContactDetail) {
  editingContact.value = row;
  dialogVisible.value = true;
}

async function handleDelete(row: ContactDetail) {
  try {
    await ElMessageBox.confirm(
      `确定删除联系人「${row.name}」吗？`,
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
  await deleteContactById(row.id);
  ElMessage.success('删除成功');
  await loadData();
}

function handleSuccess() {
  loadData();
}
</script>
<template>
  <div class="p-5">
    <p class="mb-3 text-sm text-gray-500 dark:text-gray-400">
      演示联系人档案的增删改查，数据来自 nest-demo 后端。
    </p>
    <div class="mb-3">
      <ElButton type="primary" @click="handleCreate">新增联系人</ElButton>
    </div>
    <ElTable
      v-loading="loading"
      :data="tableData"
      row-key="id"
      style="width: 100%"
    >
      <ElTableColumn prop="id" label="ID" width="70" />
      <ElTableColumn
        prop="name"
        label="姓名"
        min-width="100"
        show-overflow-tooltip
      />
      <ElTableColumn
        prop="relationRole"
        label="职位"
        min-width="110"
        show-overflow-tooltip
      />
      <ElTableColumn prop="phone" label="电话" min-width="130" />
      <ElTableColumn
        prop="remark"
        label="备注"
        min-width="160"
        show-overflow-tooltip
      />
      <ElTableColumn
        prop="email"
        label="邮箱"
        min-width="180"
        show-overflow-tooltip
      />
      <ElTableColumn label="创建时间" width="150">
        <template #default="{ row }">
          {{ formatDateTime(row.createdAt) }}
        </template>
      </ElTableColumn>
      <ElTableColumn label="更新时间" width="150">
        <template #default="{ row }">
          {{ formatDateTime(row.updatedAt) }}
        </template>
      </ElTableColumn>
      <ElTableColumn label="操作" width="110" fixed="right">
        <template #default="{ row }">
          <ElButton
            link
            type="primary"
            @click="handleEdit(row as ContactDetail)"
          >
            编辑
          </ElButton>
          <ElButton
            link
            type="danger"
            @click="handleDelete(row as ContactDetail)"
          >
            删除
          </ElButton>
        </template>
      </ElTableColumn>
      <template #empty>
        <ElEmpty
          :image-size="80"
          description="还没有联系人，点击上方「新增联系人」创建第一条"
        />
      </template>
    </ElTable>

    <ContactFormDialog
      v-model:visible="dialogVisible"
      :contact="editingContact"
      @success="handleSuccess"
    />
  </div>
</template>
