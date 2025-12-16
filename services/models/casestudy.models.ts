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

export interface CaseStudyItem {
  id: number;
  heading: string;
  subheading: string[];
  images: string[];
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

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
