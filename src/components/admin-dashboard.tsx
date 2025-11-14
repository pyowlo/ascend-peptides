
'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BlogManagement } from '@/components/admin/blog-management';
import { ProductManagement } from '@/components/admin/product-management';
import { TransformationManagement } from '@/components/admin/transformation-management';
import { UserManagement } from '@/components/admin/user-management';

export function AdminDashboard() {
  return (
    <Tabs defaultValue="products">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="products">Manage Products</TabsTrigger>
        <TabsTrigger value="blog">Manage Blog</TabsTrigger>
        <TabsTrigger value="transformations">Manage Transformations</TabsTrigger>
        <TabsTrigger value="users">Manage Users</TabsTrigger>
      </TabsList>
      <TabsContent value="products">
        <ProductManagement />
      </TabsContent>
      <TabsContent value="blog">
        <BlogManagement />
      </TabsContent>
      <TabsContent value="transformations">
        <TransformationManagement />
      </TabsContent>
      <TabsContent value="users">
        <UserManagement />
      </TabsContent>
    </Tabs>
  );
}
