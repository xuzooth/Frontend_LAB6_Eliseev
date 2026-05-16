<template>
    <div class="card">
        <h1>Регистрация</h1>
        <Form @submit="onSubmit" :validation-schema="schema" v-slot="{ meta }">
            <div class="field">
                <label>Email</label>
                <Field name="email" type="email" v-slot="{ field, meta: fm }">
                    <input
                        v-bind="field"
                        placeholder="example@mail.com"
                        :class="{ valid: fm.dirty && fm.valid, invalid: fm.dirty && !fm.valid }"
                    />
                </Field>
                <ErrorMessage name="email" class="err" />
            </div>

            <div class="field">
                <label>Password</label>
                <div class="pw-row">
                    <Field name="password" type="password" v-slot="{ field, meta: fm }">
                        <input
                            v-bind="field"
                            placeholder="Пароль"
                            :class="{ valid: fm.dirty && fm.valid, invalid: fm.dirty && !fm.valid }"
                        />
                    </Field>
                    <ul class="criteria" v-if="passwordValue">
                        <li v-for="c in criteria" :key="c.label" :class="c.test(passwordValue) ? 'ok' : 'fail'">
                            → {{ c.label }}
                        </li>
                    </ul>
                </div>
                <ErrorMessage name="password" class="err" />
            </div>

            <div class="field checkbox-row">
                <Field name="agree" type="checkbox" :value="true" v-slot="{ field }">
                    <input type="checkbox" v-bind="field" id="agree" />
                </Field>
                <label for="agree">I agree with license agreement</label>
            </div>

            <button type="submit" :disabled="!meta.valid">Зарегистрироваться</button>
        </Form>
    </div>
</template>

<script setup>
import { Form, Field, ErrorMessage, useFieldValue } from 'vee-validate'
import * as yup from 'yup'

const schema = yup.object({
    email: yup.string().required('Email обязателен').email('Некорректный email'),
    password: yup
        .string()
        .required('Пароль обязателен')
        .min(8, 'Минимум 8 символов')
        .matches(/[0-9]/, 'Нужна цифра')
        .matches(/[a-z]/, 'Нужна буква нижнего регистра')
        .matches(/[A-Z]/, 'Нужна буква верхнего регистра')
        .matches(/[^a-zA-Z0-9]/, 'Нужен спецсимвол'),
    agree: yup.boolean().oneOf([true], 'Необходимо согласие'),
})

const passwordValue = useFieldValue('password')

const criteria = [
    { label: 'Длина не менее 8', test: (v) => v.length >= 8 },
    { label: 'Цифры', test: (v) => /[0-9]/.test(v) },
    { label: 'Буквы нижнего регистра', test: (v) => /[a-z]/.test(v) },
    { label: 'Буквы верхнего регистра', test: (v) => /[A-Z]/.test(v) },
    { label: 'Спецсимволы', test: (v) => /[^a-zA-Z0-9]/.test(v) },
]

function onSubmit(values) {
    alert('Зарегистрирован: ' + values.email)
}
</script>

<style scoped>
.card { background: #fff; border-radius: 10px; padding: 36px 32px; width: 480px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
h1 { margin-bottom: 24px; font-size: 22px; }
.field { margin-bottom: 18px; display: flex; flex-direction: column; gap: 6px; }
label { font-size: 14px; font-weight: 600; color: #333; }
input[type="email"], input[type="password"] {
    padding: 9px 12px; border: 2px solid #ccc; border-radius: 6px; font-size: 15px; outline: none; width: 100%;
}
input.valid { border-color: #4caf50; }
input.invalid { border-color: #e53935; }
.err { color: #e53935; font-size: 12px; }
.checkbox-row { flex-direction: row; align-items: center; gap: 10px; }
.checkbox-row label { font-weight: normal; cursor: pointer; }
button { width: 100%; padding: 11px; background: #2196f3; color: #fff; border: none; border-radius: 6px; font-size: 16px; cursor: pointer; margin-top: 8px; }
button:disabled { background: #90caf9; cursor: not-allowed; }
.pw-row { display: flex; gap: 16px; align-items: flex-start; }
.pw-row input { flex: 1; }
.criteria { list-style: none; font-size: 13px; min-width: 190px; padding-top: 6px; }
.criteria li { margin-bottom: 3px; }
.criteria li.ok { color: #4caf50; }
.criteria li.fail { color: #e53935; }
</style>
