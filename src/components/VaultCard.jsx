import { Box, Typography, Button, Stack } from "@mui/material";
import { useState } from "react";
import CryptoJS from "crypto-js";
import toast from "react-hot-toast";

const SECRET = "secret-key";

const VaultCard = ({ item, onEdit, onDelete }) => {
  const [show, setShow] = useState(false);

  const decrypted = CryptoJS.AES.decrypt(
    item.password,
    SECRET
  ).toString(CryptoJS.enc.Utf8);

  const handleCopy = () => {
    navigator.clipboard.writeText(decrypted);
    toast.success("Password copied!");
  };

  return (
    <Box
      sx={{
        border: "1px solid #ddd",
        borderRadius: 2,
        p: 2,
        mt: 2,
      }}
    >
      <Typography fontWeight="bold">{item.site}</Typography>
      <Typography variant="body2">{item.username}</Typography>

      <Typography sx={{ my: 1 }}>
        {show ? decrypted : "••••••••"}
      </Typography>

      <Stack direction="row" spacing={1}>
        <Button size="small" onClick={() => setShow(!show)}>
          {show ? "Hide" : "Show"}
        </Button>

        <Button size="small" onClick={handleCopy}>
          Copy
        </Button>

        <Button size="small" onClick={() => onEdit(item)}>
          Edit
        </Button>

        <Button size="small" color="error" onClick={() => onDelete(item.id)}>
          Delete
        </Button>
      </Stack>
    </Box>
  );
};

export default VaultCard;