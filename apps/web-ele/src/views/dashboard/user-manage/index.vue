<script lang="ts" setup>
import type { UserDetail } from '#/api/core/nest-user';

import { onMounted, ref } from 'vue';

import { ElTable, ElTableColumn } from 'element-plus';

import { getAllUsersApi } from '#/api/core/nest-user';

const tableData = ref<UserDetail[]>([]);

onMounted(async () => {
  const result = await getAllUsersApi();
  tableData.value = result;
});
</script>

<template>
  <div class="p-5">
    <ElTable :data="tableData" style="width: 100%">
      <ElTableColumn prop="id" label="id" width="180" />
      <ElTableColumn prop="username" label="姓名" width="180" />
      <ElTableColumn prop="email" label="邮箱" />
      <ElTableColumn prop="createdAt" label="创建时间" />
      <ElTableColumn prop="updatedAt" label="更新时间" />
    </ElTable>
  </div>
</template>
