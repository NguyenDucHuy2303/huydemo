import "./App.css";
import {
  Button,
  Modal,
  TextField,
  Typography,
  Stack,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useForm, Controller } from "react-hook-form";

const initialProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 999.99, stock: 15 },
  { id: 2, name: "T-Shirt", category: "Clothing", price: 19.99, stock: 50 },
  { id: 3, name: "Coffee Beans", category: "Food", price: 14.99, stock: 0 },
  {
    id: 4,
    name: "Smartphone",
    category: "Electronics",
    price: 699.99,
    stock: 25,
  },
  { id: 5, name: "Jeans", category: "Clothing", price: 49.99, stock: 30 },
  { id: 6, name: "Chocolate 1", category: "Food", price: 4.99, stock: 100 },
  { id: 7, name: "Chocolate 2", category: "Food", price: 4.99, stock: 100 },
  { id: 8, name: "Chocolate 3", category: "Food", price: 4.99, stock: 100 },
  { id: 9, name: "Chocolate 4", category: "Food", price: 4.99, stock: 100 },
  { id: 10, name: "Chocolate 5", category: "Food", price: 4.99, stock: 100 },
  { id: 11, name: "Chocolate 6", category: "Food", price: 4.99, stock: 100 },
  { id: 12, name: "Chocolate 7", category: "Food", price: 4.99, stock: 100 },
];

const categories = ["All", "Electronics", "Clothing", "Food"];

function App() {
  const [products, setProducts] = React.useState(initialProducts);
  const [isOpen, setIsOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [pageSize, setPageSize] = useState(5);
  const [page, setPage] = useState(0);

  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      name: "",
      category: "",
      price: "",
      stock: "",
    },
  });

  // YOUR CODE HERE
  const columns = [
    {
      field: "id",
      headerName: "id",
    },
    {
      field: "name",
      headerName: "Name",
    },
    {
      field: "category",
      headerName: "category",
    },
    {
      field: "price",
      headerName: "price",
    },
    {
      field: "stock",
      headerName: "stock",
    },
    {
      field: "cong",
      headerName: "cong",
      renderCell: (params) => {
        return (
          <Button
            startIcon={<AddIcon />}
            onClick={() => handleClickAdd(params.row.id)}
          />
        );
      },
    },
    {
      field: "tru",
      headerName: "tru",
      renderCell: (params) => (
        <Button
          startIcon={<RemoveIcon />}
          onClick={() => handleClickRemove(params.row.id)}
        />
      ),
    },
  ];

  const handleClickAdd = (id) => {
    const updatedProducts = products.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          stock: item.stock + 10,
        };
      } else {
        return item;
      }
    });
    setProducts(updatedProducts);
  };

  const handleClickRemove = (id) => {
    const updatedProducts = products.map((item) => {
      if (item.id === id) {
        const newStock = item.stock - 10;
        return {
          ...item,
          stock: newStock > 0 ? newStock : item.stock,
        };
      } else {
        return item;
      }
    });
    setProducts(updatedProducts);
  };

  const getFilteredProducts = () => {
    let filtered = [...products];
    if (search && search.trim() !== "") {
      filtered = filtered.filter((item) => {
        return item.name.toLowerCase().includes(search.toLowerCase());
      });
    }
    if (filterCategory !== "All") {
      filtered = filtered.filter((item) => {
        return item.category === filterCategory;
      });
    }
    return filtered;
  };

  const handleOpenForm = () => setIsOpen(true);
  const handleCloseForm = () => {
    reset();
    setIsOpen(false);
  };

  const handleAddProduct = (data) => {
    if (!data.name) return;
    const id = products.length + 1;
    const productToAdd = {
      id,
      name: data.name,
      category: data.category,
      price: parseFloat(data.price) || 0,
      stock: parseInt(data.stock) || 0,
    };
    setProducts([productToAdd, ...products]);
    reset();
    setIsOpen(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Huy</h1>
      <Stack direction={"column"} gap={3}>
        <Stack direction={"row"} gap={3} alignItems={"center"} height={"40px"}>
          <Button
            onClick={handleOpenForm}
            variant="contained"
            className="h-full"
            style={{
              height: "100%",
            }}
          >
            Add
          </Button>
          <TextField
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              height: "100%",
              "& .MuiOutlinedInput-root": {
                height: "100%",
              },
            }}
          />
          <FormControl size="small">
            <InputLabel >
              Category
            </InputLabel>
            <Select
            
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              {categories.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
        <DataGrid
          columns={columns}
          rows={getFilteredProducts()}
          pagination
          autoHeight
          pageSizeOptions={[5, 10, 20]}
          paginationModel={{ page, pageSize }}
          onPaginationModelChange={(model) => {
            setPage(model.page);
            setPageSize(model.pageSize);
          }}
        />
      </Stack>
      <Modal open={isOpen} onClose={handleCloseForm}>
        <form onSubmit={handleSubmit(handleAddProduct)}>
          <Stack
            sx={{
              p: 4,
              background: "white",
              margin: "100px auto",
              width: 400,
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Typography variant="h6">Add</Typography>
            <Controller
              name="name"
              control={control}
              rules={{ required: "Name is required" }}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  label="Name"
                  {...field}
                  error={!!error}
                  helperText={error ? error.message : ""}
                />
              )}
            />
        
            <FormControl>
              <InputLabel id="category-label">Category</InputLabel>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Select labelId="category-label" {...field}>
                    {categories
                      .filter((c) => c !== "All")
                      .map((item) => (
                        <MenuItem key={item} value={item}>
                          {item}
                        </MenuItem>
                      ))}
                  </Select>
                )}
              /> 
            </FormControl>
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <TextField label="Price" type="number" {...field} />
              )}
            />
            <Controller
              name="stock"
              control={control}
              render={({ field }) => (
                <TextField label="Stock" type="number" {...field} />
              )}
            />
            <Button type="submit" variant="contained">
              Add
            </Button>
          </Stack>
        </form>
      </Modal>
    </div>
  );
}

export default App;