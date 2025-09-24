import { Provider } from "@/components/ui/provider"
import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from "react-router-dom";
import { routes } from "./routes";
import { Box } from '@chakra-ui/react';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider>
     <Box bg="gray.100" minH="100vh" w="100%">
       <RouterProvider
          router={routes}
         future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        />
      </Box>
    </Provider>
  </React.StrictMode>
);
