import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
} from "@mui/material";

export default function UserForm({ open, onClose, onSave, initial }) {
  const isCreating = !initial;
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    if (initial) {
      setForm({ name: initial.name || "", email: initial.email || "", password: "" });
    } else {
      setForm({ name: "", email: "", password: "" });
    }
  }, [initial, open]);

  const handleSave = async () => {
    // Validate required fields
    if (!form.name || !form.email) {
      return; // Let HTML5 validation handle this
    }
    if (isCreating && !form.password) {
      return; // Let HTML5 validation handle this
    }
    
    // When creating, include password; when editing, exclude it
    const dataToSave = isCreating 
      ? { name: form.name, email: form.email, password: form.password }
      : { name: form.name, email: form.email };
    
    await onSave(dataToSave);
    // Don't close here - let parent component handle closing on success
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initial ? "Edit User" : "Create User"}</DialogTitle>
      <DialogContent>
        <TextField
          label="Name"
          fullWidth
          sx={{ mt: 1 }}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <TextField
          label="Email"
          fullWidth
          sx={{ mt: 2 }}
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        {isCreating && (
          <TextField
            label="Password"
            fullWidth
            type="password"
            sx={{ mt: 2 }}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          {initial ? "Update" : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
