import api from "./api";
import endpoints from "./endpoints";
import {
  DeleteFaqsDataRes,
  FaqDataReq,
  FaqsDataRes,
} from "./models/faq.models";

export async function getAllFaq(data: { page: string; size: string }) {
  return api.get<FaqsDataRes>(
    endpoints.getAllFaq +
      "?is_paginate=true&page=" +
      data.page +
      "&size=" +
      data.size
  );
}
