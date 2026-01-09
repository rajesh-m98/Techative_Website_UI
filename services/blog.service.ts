import api from "./api";
import endpoints from "./endpoints";
import { BlogDataRes, BlogSingleRes } from "./models/blog.models";

/* ================= GET ALL BLOGS ================= */
export async function getAllBlogs(data: { page: string; size: string }) {
  return api.get<BlogDataRes>(
    endpoints.getAllBlogs +
      "?is_paginate=true&page=" +
      data.page +
      "&size=" +
      data.size
  );
}

/* ================= GET BLOG BY ID ================= */
export async function getBlogById(blogId: string | number) {
  return api.get<BlogSingleRes>(`${endpoints.getBlogById}?blog_id=${blogId}`);
}
