<script lang="ts" setup>
import type { FormRules } from 'element-plus';

import type { ContactDetail } from '#/api/core/nest-contact';

import { computed, nextTick, reactive, ref, watch } from 'vue';

import {
  ElButton,
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElMessage,
} from 'element-plus';

import { saveContactApi, updateContactApi } from '#/api/core/nest-contact';

const props = defineProps<{
  contact?: ContactDetail | null;
}>();

const emit = defineEmits<{
  success: [];
}>();

const visible = defineModel<boolean>('visible', { default: false });

const formRef = ref();

const submitting = ref(false);

const isEdit = computed(() => Boolean(props.contact?.id));

const formData = reactive({
  name: '',
  email: '',
  relationRole: '',
  phone: '',
  remark: '',
});

const rules: FormRules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    { min: 2, max: 50, message: '姓名长度为 2 到 50 个字符', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' },
  ],
  relationRole: [
    { required: true, message: '请输入职位', trigger: 'blur' },
    {
      min: 2,
      max: 100,
      message: '职位长度为 2 到 100 个字符',
      trigger: 'blur',
    },
  ],
  phone: [
    { required: true, message: '请输入电话', trigger: 'blur' },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确的手机号',
      trigger: 'blur',
    },
  ],
  remark: [
    { required: true, message: '请输入备注', trigger: 'blur' },
    {
      min: 5,
      max: 100,
      message: '备注长度为 5 到 100 个字符',
      trigger: 'blur',
    },
  ],
};

watch(visible, (value) => {
  if (!value) {
    return;
  }
  if (props.contact) {
    formData.name = props.contact.name;
    formData.email = props.contact.email;
    formData.relationRole = props.contact.relationRole;
    formData.phone = props.contact.phone;
    formData.remark = props.contact.remark;
  } else {
    resetForm();
  }
  nextTick(() => formRef.value?.clearValidate());
});

function resetForm() {
  formData.name = '';
  formData.email = '';
  formData.relationRole = '';
  formData.phone = '';
  formData.remark = '';
  formRef.value?.clearValidate();
}

async function handleSubmit() {
  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) {
    return;
  }
  const contactId = props.contact?.id;
  submitting.value = true;
  try {
    if (contactId) {
      const payload: Partial<ContactDetail> = { ...formData };
      await updateContactApi(contactId, payload);
      ElMessage.success('更新联系人成功');
    } else {
      const payload: ContactDetail = {
        id: 0,
        ...formData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      await saveContactApi(payload);
      ElMessage.success('新增联系人成功');
    }
    visible.value = false;
    emit('success');
  } finally {
    submitting.value = false;
  }
}

function handleClose() {
  visible.value = false;
}
</script>

<template>
  <ElDialog
    v-model="visible"
    :title="isEdit ? '编辑联系人' : '新增联系人'"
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
      <ElFormItem label="姓名" prop="name">
        <ElInput v-model="formData.name" placeholder="请输入姓名" />
      </ElFormItem>
      <ElFormItem label="邮箱" prop="email">
        <ElInput v-model="formData.email" placeholder="请输入邮箱" />
      </ElFormItem>
      <ElFormItem label="职位" prop="relationRole">
        <ElInput v-model="formData.relationRole" placeholder="请输入职位" />
      </ElFormItem>
      <ElFormItem label="电话" prop="phone">
        <ElInput v-model="formData.phone" placeholder="请输入电话" />
      </ElFormItem>
      <ElFormItem label="备注" prop="remark">
        <ElInput
          v-model="formData.remark"
          type="textarea"
          :rows="3"
          maxlength="100"
          show-word-limit
          placeholder="请输入备注"
        />
      </ElFormItem>
    </ElForm>
    <template #footer>
      <ElButton :disabled="submitting" @click="handleClose">取消</ElButton>
      <ElButton type="primary" :loading="submitting" @click="handleSubmit">
        确定
      </ElButton>
    </template>
  </ElDialog>
</template>
