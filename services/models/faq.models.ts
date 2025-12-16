// FAQ item returned from API
export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface FaqListData {
  items: FaqItem[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface FaqsDataRes {
  status: boolean;
  data: FaqListData;
  message: string;
}

export type DeleteFaqsDataRes = {
  status: boolean;
  data: string;
  message: string;
};

export interface FaqDataReq {
  question: string;
  answer: string;
  faqId?: string;
}
