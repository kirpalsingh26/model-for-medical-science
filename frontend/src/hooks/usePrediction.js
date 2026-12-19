import { useState, useCallback } from 'react';
import { predictMri, predictMriSample, predictStroke } from '../api/predictions';

export function usePrediction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const runMriPrediction = useCallback(async (fileOrSampleUrl) => {
    setLoading(true);
    setError(null);
    try {
      let res;
      if (typeof fileOrSampleUrl === 'string') {
        res = await predictMriSample(fileOrSampleUrl);
      } else {
        const formData = new FormData();
        formData.append('file', fileOrSampleUrl);
        res = await predictMri(formData);
      }
      setResult(res.data);
      return res.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const runStrokePrediction = useCallback(async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await predictStroke(payload);
      setResult(res.data);
      return res.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearResult = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return {
    loading,
    error,
    result,
    predictMri: runMriPrediction,
    predictStroke: runStrokePrediction,
    clearResult
  };
}
