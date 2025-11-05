import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import * as React from "react";
import type { IAppRow } from "../../types/apps.types.ts";
import type { IAppParams } from "../../pages/AppsDiscovery.tsx";

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#434736",
    color: "#FFF",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledBodyTableCell = styled(TableCell)(() => ({
  border: "none",
  color: "#FFF",
}));

const StyledTableRow = styled(TableRow)(() => ({
  backgroundColor: "#3E3E3E",
  borderTop: "10px solid #393939",
  borderBottom: "10px solid #393939",
}));

type TProps = {
  data: IAppRow[];
  handleUpdateParams: (key: string, value: string | number) => void;
  params: IAppParams;
  totalItems: number;
  isLoading: boolean;
};

const AppDiscoveryTable = (props: TProps) => {
  const { data, handleUpdateParams, totalItems, params, isLoading } = props;

  const handleChangePage = (
    _e: React.MouseEvent<HTMLButtonElement> | null,
    page: number,
  ) => {
    handleUpdateParams("pageNumber", page);
  };
  const handleChangeRowsPerPage = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  ) => {
    const value = e.target.value;
    handleUpdateParams("pageSize", +value);
  };

  return (
    <Box sx={{ overflow: "auto" }}>
      <TableContainer
        component={Paper}
        sx={{
          maxHeight: "calc(100vh - 100px)",
          boxShadow: "none",
          borderRadius: "4px",
          backgroundColor: "#393939",
        }}
      >
        <Table
          stickyHeader
          aria-label="sticky table"
          sx={{
            borderCollapse: "separate",
            borderSpacing: "0 10px",
          }}
        >
          <TableHead>
            <TableRow>
              <StyledTableCell>Name</StyledTableCell>
              <StyledTableCell>Category</StyledTableCell>
              <StyledTableCell>Connection</StyledTableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading && (
              <TableCell colSpan={3} align="center">
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    height: "200px",
                  }}
                >
                  <CircularProgress />
                </Box>
              </TableCell>
            )}
            {data?.map((row) => (
              <StyledTableRow key={row.appName}>
                <StyledBodyTableCell>{row.appName}</StyledBodyTableCell>
                <StyledBodyTableCell>{row.category}</StyledBodyTableCell>
                <StyledBodyTableCell>
                  {row.appSources.join(", ")}
                </StyledBodyTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        sx={{
          backgroundColor: "#3E3E3E",
          border: "none",
          color: "#FFF",
        }}
        rowsPerPageOptions={[25, 50]}
        component="div"
        count={totalItems}
        rowsPerPage={params.pageSize}
        page={params.pageNumber}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
};

export default AppDiscoveryTable;
