import api from "./api";
import endpoints from "./endpoints";
import { GetAllCasestudyRes } from "./models/casestudy.models";

export async function getAllCasestudy(data: { page: string; size: string }) {
  return api.get<GetAllCasestudyRes>(
    endpoints.getAllCasestudy +
      "?is_paginate=true&page=" +
      data.page +
      "&size=" +
      data.size
  );
}
