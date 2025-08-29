<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';
import AppLayout from '@/layouts/AppLayout.vue';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, } from '@inertiajs/vue3';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products',
    },
];
const props = defineProps<{
    flash: {
        success?: string;
        error?: string;
        info?: string;
        warning?: string;
    };
}>();
</script>

<template>
    <Head title="Products" />
    
    <AppLayout :breadcrumbs="breadcrumbs">
        <div v-if="props.flash.success" class="bg-green-200 p-2 rounded">
        {{ props.flash.success }}
  </div>
  <div v-if="props.flash.error" class="bg-red-200 p-2 rounded">
    {{ props.flash.error }}
  </div>
        <div class="p-4">
            <Link href="/products/create">
                <Button>Create a product</Button>
            </Link>
        </div>
    </AppLayout>
</template>
