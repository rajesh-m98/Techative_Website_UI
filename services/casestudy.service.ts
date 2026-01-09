import api from "./api";
import endpoints from "./endpoints";
import {
  CasestudySingleRes,
  GetAllCasestudyRes,
} from "./models/casestudy.models";

export async function getAllCasestudy(data: { page: string; size: string }) {
  return api.get<GetAllCasestudyRes>(
    endpoints.getAllCasestudy +
      "?is_paginate=true&page=" +
      data.page +
      "&size=" +
      data.size
  );
}

export async function getCasestudyById(caseStudyId: string | number) {
  return api.get<CasestudySingleRes>(
    `${endpoints.getCasestudyById}?casestudy_id=${caseStudyId}`
  );
}
