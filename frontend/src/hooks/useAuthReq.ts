import { useEffect } from "react";
import { ClerkLoaded, useAuth } from "@clerk/react";
import type { AxiosRequestHeaders } from "axios";
import api from "../lib/axios";

import React from 'react'

function useAuthReq() {
  const {isSignedIn, getToken, isLoaded } =  useAuth();

  useEffect(() => {
    const interceptor = api.interceptors.request.use(
      async (config) => {
        if (isSignedIn) {
          const token = await getToken();
          if (token) {
            if (!config.headers) {
              config.headers = {} as AxiosRequestHeaders;
            }
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    return () => api.interceptors.request.eject(interceptor);
  }, [isSignedIn, getToken]);

  return { isSignedIn, ClerkLoaded: isLoaded };
}

export default useAuthReq