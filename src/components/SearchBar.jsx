import { TextField } from "@mui/material";

const SearchBar = ({ value, onChange }) => {
  return (
    <TextField
      fullWidth
      label="Search by site"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      sx={{ mb: 2 }}
    />
  );
};

export default SearchBar;