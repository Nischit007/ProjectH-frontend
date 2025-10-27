import axios from 'axios';
import { API_BASE_URL } from '@/configs';
import { getAccessToken } from '@/utils';

/**
 * API Utility Class for managing HTTP requests with Axios.
 */
function ApiClient() {
  const handleError = (error: any) => {
    // Handling 401 - Unauthorized Error (e.g. expired token)
    if (error?.response?.status === 401) {
      throw error?.response?.data?.message
        ? new Error(error?.response?.data?.message)
        : new Error('Login expired');
    }
    // Handling 404 - Not Found Error (e.g. wrong API routes)
    else if (error?.response?.status === 404) {
      throw error?.response?.data?.message
        ? new Error(error?.response?.data?.message)
        : new Error('Routes not found');
    }
    // Handling other types of errors
    else {
      if (error?.response?.data) {
        throw error?.response?.data; // Return specific data error message
      } else {
        throw error?.response; // Return a general error response
      }
    }
  };

  const handleSuccess = (response: any) => {
    // If the response status is 200 (OK), return the response data.
    if (response?.status === 200) {
      return response?.data;
    }
    // Otherwise, return the entire response object.
    return response;
  };

  const apiAxiosInstance = () => {
    const axiosInstance = axios.create({
      baseURL: API_BASE_URL, // Set base URL for API requests
      headers: {
        Authorization: getAccessToken(),
        'Content-Type': 'application/json', // Set content type as JSON
        Accept: 'application/json', // Accept JSON responses
      },
    });

    // Add interceptors for handling responses and errors globally
    axiosInstance.interceptors.response.use(handleSuccess, handleError);
    return axiosInstance;
  };

  async function getApi(url: string, body?: Record<string, any>) {
    return await apiAxiosInstance().get(url, {
      params: body, // Attach query parameters to the GET request
    });
  }

  async function getBlobResApi(url: string, body?: Record<string, any>) {
    return await apiAxiosInstance().get(url, {
      params: body,
      responseType: 'blob', // Expect a blob response type (e.g., files or images)
    });
  }

  async function postApi(url: string, body?: Record<string, any>) {
    // Make POST request with body data
    return await apiAxiosInstance().post(url, body); // Return the response
  }

  async function putApi(url: string, body?: Record<string, any>) {
    return await apiAxiosInstance().put(url, body);
  }

  async function patchApi(url: string, body?: Record<string, any>) {
    return await apiAxiosInstance().patch(url, body);
  }

  async function deleteApi(url: string, body?: Record<string, any>) {
    return await apiAxiosInstance().delete(url, {
      data: body, // Attach data to the DELETE request
    });
  }

  async function postFormApi(url: string, body?: Record<string, any>) {
    return await apiAxiosInstance().post(url, body, {
      headers: {
        'Content-Type': 'multipart/form-data', // Specify multipart/form-data for file uploads
      },
    });
  }

  // Return the API methods and utility functions for use in other parts of the app
  return {
    getApi,
    postApi,
    putApi,
    deleteApi,
    patchApi,
    postFormApi,
    getBlobResApi,
  };
}

export default ApiClient;
