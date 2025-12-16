import api from "./api";
import endpoints from "./endpoints";
import { BlogDataRes } from "./models/blog.models";
export async function getAllBlogs(data: { page: string; size: string }) {
  return api.get<BlogDataRes>(
    endpoints.getAllBlogs +
      "?is_paginate=true&page=" +
      data.page +
      "&size=" +
      data.size
  );
}
