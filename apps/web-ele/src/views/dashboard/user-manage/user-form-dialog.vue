<script lang="ts" setup>
import type { FormRules } from 'element-plus';

import type { UserDetail } from '#/api/core/nest-user';

import { computed, nextTick, reactive, ref, watch } from 'vue';

import {
  ElButton,
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElMessage,
} from 'element-plus';

import { saveUserApi, updateUserApi } from '#/api/core/nest-user';

const props = defineProps<{
  user?: null | UserDetail;
}>();

const emit = defineEmits<{
  success: [];
}>();

const visible = defineModel<boolean>('visible', { default: false });

const formRef = ref();

const isEdit = computed(() => Boolean(props.user?.id));

const formData = reactive({
  username: '',
  email: '',
  password: '',
});

const rules = computed<FormRules>(() => ({
  username: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' },
  ],
  password: isEdit.value
    ? [
        {
          validator: (_rule, value, callback) => {
            if (!value || value.length >= 6) {
              callback();
            } else {
              callback(new Error('密码至少 6 位'));
            }
          },
          trigger: 'blur',
        },
      ]
    : [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, message: '密码至少 6 位', trigger: 'blur' },
      ],
}));

watch(visible, (value) => {
  if (!value) {
    return;
  }
  if (props.user) {
    formData.username = props.user.username;
    formData.email = props.user.email;
    formData.password = '';
  } else {
    resetForm();
  }
  nextTick(() => formRef.value?.clearValidate());
});

function resetForm() {
  formData.username = '';
  formData.email = '';
  formData.password = '';
  formRef.value?.clearValidate();
}

async function handleSubmit() {
  await formRef.value.validate();
  const userId = props.user?.id;
  if (userId) {
    const payload: Partial<UserDetail> = {
      username: formData.username,
      email: formData.email,
      password: formData.password || undefined,
    };
    await updateUserApi(userId, payload);
    ElMessage.success('更新用户成功');
  } else {
    const payload: UserDetail = {
      id: 0,
      ...formData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await saveUserApi(payload);
    ElMessage.success('新增用户成功');
  }
  visible.value = false;
  emit('success');
}

function handleClose() {
  visible.value = false;
}
</script>

<template>
  <ElDialog
    v-model="visible"
    :title="isEdit ? '编辑用户' : '新增用户'"
    width="500px"
    @closed="resetForm"
  >
    <ElForm
      ref="formRef"
      :model="formData"
      :rules="rules"
      :validate-on-rule-change="false"
      label-width="80px"
    >
      <ElFormItem label="姓名" prop="username">
        <ElInput v-model="formData.username" placeholder="请输入姓名" />
      </ElFormItem>
      <ElFormItem label="邮箱" prop="email">
        <ElInput v-model="formData.email" placeholder="请输入邮箱" />
      </ElFormItem>
      <ElFormItem label="密码" prop="password">
        <ElInput
          v-model="formData.password"
          type="password"
          show-password
          :placeholder="isEdit ? '不填则不修改密码' : '请输入密码'"
        />
      </ElFormItem>
    </ElForm>
    <template #footer>
      <ElButton @click="handleClose">取消</ElButton>
      <ElButton type="primary" @click="handleSubmit">确定</ElButton>
    </template>
  </ElDialog>
</template>
