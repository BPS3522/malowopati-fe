import { useCallback } from 'react';
import useAxiosPrivate from "@/hooks/use-axios-private";

export default function useEvaluasiApi() {
  const axiosPrivate = useAxiosPrivate();
  const controller = new AbortController();

  const getEvaluasiBulan = useCallback(async (month: string, year: string) => {
    const response = await axiosPrivate.get(`/evaluasi?year=${year}&month=${month}`, {
      signal: controller.signal
    });
    return response.data;
  }, [axiosPrivate]);

  const saveEvaluasiBulan = useCallback(async (payload: {
    bulan: string;
    tahun: string;
    data: Array<{ mitraId: number; tim: string; nilai: number }>;
  }) => {
    const response = await axiosPrivate.post(`/evaluasi`, payload);
    return response.data;
  }, [axiosPrivate]);

  return { getEvaluasiBulan, saveEvaluasiBulan };
}