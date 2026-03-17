import { useSelector } from "react-redux";
import { useVault } from "../features/hooks/useVault";
import { Box, Typography } from "@mui/material";
import VaultCard from "../components/VaultCard";
import { useState } from "react";
import CryptoJS from "crypto-js";
import EditVaultDialog from "../components/EditVaultDialog";
import SearchBar from "../components/SearchBar";
import { useDebounce } from "use-debounce";
import toast from "react-hot-toast";

const Dashboard = () => {
  const user = useSelector((state) => state.auth.user);

  const { data = [], isLoading, deleteVault, updateVault } = useVault(user?.id);

  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 300);

  const filtered = data.filter((item) =>
    item.site.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const SECRET = "secret-key";

  const handleDelete = (id) => {
  toast((t) => (
    <div>
      <p>Delete this entry?</p>

      <button
        onClick={() => {
          deleteVault(id);
          toast.dismiss(t.id);
          toast.success("Deleted!");
        }}
      >
        Yes
      </button>

      <button onClick={() => toast.dismiss(t.id)}>
        Cancel
      </button>
    </div>
  ));
};

  const handleEdit = (item) => {
    const decrypted = CryptoJS.AES.decrypt(item.password, SECRET).toString(
      CryptoJS.enc.Utf8
    );

    setSelected({ ...item, password: decrypted });
    setOpen(true);
  };

  const handleUpdate = (updatedData) => {
    updateVault(updatedData);
  };

  return (
    <Box sx={{ maxWidth: 600 }}>
      <Typography variant="h5" sx={{marginBottom:"30px"}}>All Credentials</Typography>


      <SearchBar value={search} onChange={setSearch} />

      <Box mt={2}>
        {isLoading ? (
          <p>Loading...</p>
        ) : filtered.length === 0 ? (
          <p>🔍 No matching results</p>
        ) : (
          filtered.map((item) => (
            <VaultCard
              key={item.id}
              item={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </Box>

      <EditVaultDialog
        open={open}
        onClose={() => setOpen(false)}
        selected={selected}
        onUpdate={handleUpdate}
      />
    </Box>
  );
};

export default Dashboard;