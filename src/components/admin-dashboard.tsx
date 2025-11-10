
'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BlogManagement } from '@/components/admin/blog-management';
import { ProductManagement } from '@/components/admin/product-management';

export function AdminDashboard() {
  return (
    <Tabs defaultValue="products">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="products">Manage Products</TabsTrigger>
        <TabsTrigger value="blog">Manage Blog</TabsTrigger>
      </TabsList>
      <TabsContent value="products">
        <ProductManagement />
      </TabsContent>
      <TabsContent value="blog">
        <BlogManagement />
      </TabsContent>
    </Tabs>
  );
}
