import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import CryptoJS from "crypto-js";

const SECRET = "secret-key";

const EditVaultDialog = ({ open, onClose, selected, onUpdate }) => {
  const { register, handleSubmit, reset } = useForm();


  useEffect(() => {
    if (selected) {
      reset({
        site: selected.site,
        username: selected.username,
        password: selected.password,
      });
    }
  }, [selected, reset]);

  const onSubmit = (data) => {
    const encrypted = CryptoJS.AES.encrypt(
      data.password,
      SECRET
    ).toString();

    onUpdate({
      ...selected,
      ...data,
      password: encrypted,
    });

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Edit Entry</DialogTitle>

      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            margin="normal"
            label="Site"
            {...register("site")}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Username"
            {...register("username")}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Password"
            {...register("password")}
          />

          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Update
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditVaultDialog;