import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../redux/userSlice";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import UserForm from "../components/UserForm";

export default function Users() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((s) => s.users);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleCreate = async (data) => {
    const result = await dispatch(createUser(data));
    if (result.meta.requestStatus === "fulfilled") {
      setSnackbar({ open: true, message: "User created successfully!", severity: "success" });
      setOpen(false);
      dispatch(fetchUsers());
    } else {
      setSnackbar({ 
        open: true, 
        message: result.payload || "Failed to create user", 
        severity: "error" 
      });
    }
  };

  const handleUpdate = async (data) => {
    const result = await dispatch(updateUser({ id: editing.id, ...data }));
    if (result.meta.requestStatus === "fulfilled") {
      setSnackbar({ open: true, message: "User updated successfully!", severity: "success" });
      setEditing(null);
      setOpen(false);
      dispatch(fetchUsers());
    } else {
      setSnackbar({ 
        open: true, 
        message: result.payload || "Failed to update user", 
        severity: "error" 
      });
    }
  };

  const handleDelete = async (id) => {
    const result = await dispatch(deleteUser(id));
    if (result.meta.requestStatus === "fulfilled") {
      setSnackbar({ open: true, message: "User deleted successfully!", severity: "success" });
      dispatch(fetchUsers());
    } else {
      setSnackbar({ 
        open: true, 
        message: result.payload || "Failed to delete user", 
        severity: "error" 
      });
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Button
        variant="contained"
        onClick={() => {
          setEditing(null);
          setOpen(true);
        }}
      >
        Create User
      </Button>
      <UserForm
        open={open && !editing}
        onClose={() => setOpen(false)}
        onSave={handleCreate}
        initial={null}
      />
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading && list.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} align="center">
                Loading...
              </TableCell>
            </TableRow>
          ) : list.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} align="center">
                No users found
              </TableCell>
            </TableRow>
          ) : (
            list.map((u, i) => (
              <TableRow key={u.id}>
                <TableCell>{i + 1}</TableCell>
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>
                  <IconButton
                    onClick={() => {
                      setEditing(u);
                      setOpen(true);
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(u.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      {/* edit dialog */}
      <UserForm
        open={open && !!editing}
        onClose={() => {
          setOpen(false);
          setEditing(null);
        }}
        onSave={handleUpdate}
        initial={editing}
      />
      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
