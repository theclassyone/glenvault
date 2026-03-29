import { getPapers, getSubjects } from "./fileService";

export interface ApiResponse<T> {
  status: number;
  data: T;
}

export const fetchSubjects = async (level: string): Promise<ApiResponse<string[]>> => {
  return {
    status: 200,
    data: getSubjects(level),
  };
};

export const fetchPapers = async (level: string, subject: string): Promise<ApiResponse<string[]>> => {
  return {
    status: 200,
    data: getPapers(level, subject),
  };
};
