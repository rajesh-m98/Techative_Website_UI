export interface BlogDataRes {
  status: boolean;
  data: BlogData;
  message: string;
}

export interface BlogData {
  items: BlogItem[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface BlogItem {
  id: number;
  heading: string;
  description: string[];
  images: string[];
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface AddBlogReq {
  heading: string;
  description: string[];
  images: string[];
  blogId?: string;
}

export type DeleteBlogRes = {
  status: boolean;
  data: string;
  message: string;
};

export interface BlogSingleRes {
  status: boolean;
  data: BlogItem;
  message: string;
}

export interface BlogDataNoPagenate {
  status: boolean;
  data: BlogItem[];
  message: string;
}
