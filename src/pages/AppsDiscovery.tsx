import { Box } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { apiClient } from "../lib/api/appApi.ts";
import * as React from "react";
import { useEffect, useState } from "react";
import type { IAppRow, IApps } from "../types/apps.types.ts";
import AppDiscoveryTable from "../components/tables/AppDiscoveryTable.tsx";

export interface IAppParams {
  appName: string;
  category: string;
  pageNumber: number;
  pageSize: number;
}

const AppsDiscovery = () => {
  const [params, setParams] = React.useState<IAppParams>({
    appName: "",
    category: "",
    pageNumber: 0,
    pageSize: 25,
  });

  const [apps, setApps] = useState<IAppRow[]>([]);
  const [totalItems, setTotalItems] = useState<number>(0);

  const fetchApps = useMutation<IApps, Error, IAppParams>({
    mutationFn: (params) =>
      apiClient.put("app-service/get-apps", params).then((res) => res.data),

    onSuccess: (res) => {
      setApps(res?.appRows);
      setTotalItems(res?.totalCount);
    },
  });

  useEffect(() => {
    fetchApps.mutate({
      appName: "",
      category: "",
      pageNumber: params.pageNumber + 1,
      pageSize: params.pageSize,
    });
  }, [params]);

  const handleUpdateParams = (key: string, value: string | number) => {
    setParams((prevState) => ({ ...prevState, [key]: value }));
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr 330px",
        gap: 2,
        height: "100%",
      }}
    >
      <Box sx={{ bgcolor: "#393939", p: 1 }}>
        <AppDiscoveryTable
          data={apps}
          handleUpdateParams={handleUpdateParams}
          params={params}
          totalItems={totalItems}
          isLoading={fetchApps.isPending}
        />
      </Box>

      <Box sx={{ bgcolor: "#393939", p: 1 }}>Filters</Box>
    </Box>
  );
};

export default AppsDiscovery;
