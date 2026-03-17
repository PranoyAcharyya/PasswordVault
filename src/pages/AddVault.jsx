import { useSelector } from "react-redux";
import { useVault } from "../features/hooks/useVault";
import { useForm } from "react-hook-form";
import { TextField, Button, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  site: yup.string().required("Site is required"),
  username: yup.string().required("Username is required"),
  password: yup
    .string()
    .min(4, "Min 4 characters")
    .required("Password is required"),
});

const AddVault = () => {
  const user = useSelector((state) => state.auth.user);

  const { addVault } = useVault(user?.id);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      await addVault({ ...data, userId: user.id });

      toast.success("Credential added successfully 🔐");

      reset();

      navigate("/");
    } catch (error) {
      toast.error("Something went wrong ❌");
    }
  };

  return (
    <Box sx={{ maxWidth: 500 }}>
      <Typography variant="h5">Add Credential</Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          fullWidth
          label="Site"
          margin="normal"
          {...register("site")}
          error={!!errors.site}
          helperText={errors.site?.message}
        />

        <TextField
          fullWidth
          label="Username"
          margin="normal"
          {...register("username")}
          error={!!errors.username}
          helperText={errors.username?.message}
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          margin="normal"
          {...register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Add
        </Button>
      </form>
    </Box>
  );
};

export default AddVault;
