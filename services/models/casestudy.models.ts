/* ================= GET ALL CASE STUDIES ================= */
export interface GetAllCasestudyRes {
  status: boolean;
  message: string;
  data: CaseStudyData;
}

export interface CaseStudyData {
  items: CaseStudyItem[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

/* ================= CASE STUDY ITEM ================= */
export interface CaseStudyItem {
  id: number;
  heading: string;
  subheading: string[];
  images: string[];
  industry?: string | null;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

/* ================= SINGLE CASE STUDY RESPONSE ================= */
export interface CasestudySingleRes {
  status: boolean;
  message: string;
  data: CaseStudyItem;
}

/* ================= REQUEST / DELETE ================= */
export interface CaseStudyDataReq {
  heading: string;
  subheading: string[];
  images: string[];
  casestudyId?: string;
}

export type DeleteCasestudyRes = {
  status: boolean;
  data: string;
  message: string;
};
