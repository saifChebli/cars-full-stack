import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Modal, Table } from "antd";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [loading, setLoading] = useState(false);

  // --- API Call Functions (No changes) ---
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/v1/category/get-category");
      if (data?.success) {
        setCategories(data.category.map((cat) => ({ ...cat, key: cat._id })));
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) {
      toast.error("Category name cannot be empty.");
      return;
    }
    try {
      setLoading(true);
      const { data } = await axios.post("/api/v1/category/create-category", {
        categoryName: newCategoryName,
      });
      if (data?.success) {
        toast.success(`"${data.category.categoryName}" added successfully.`);
        setNewCategoryName("");
        fetchCategories();
      } else {
        toast.error(data.message || "Failed to add category.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while adding category.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // --- Ant Design Table Configuration ---
  const tableColumns = [
    {
      title: "Category Name",
      dataIndex: "categoryName",
      key: "categoryName",
      // MODIFIED: Increased font size
      render: (text) => <span className="font-medium text-gray-800 text-lg">{text}</span>,
    },
    {
      title: "Actions",
      key: "actions",
      render: (record) => (
        <div className="flex space-x-3">
          {/* MODIFIED: Increased padding and font size */}
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-5 rounded-lg text-base transition">
            Edit
          </button>
          <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-5 rounded-lg text-base transition">
            Delete
          </button>
        </div>
      ),
    },
  ];

  // --- CSS-in-JS for Ant Design Table Overrides (Light Theme) ---
  const antdTableStyles = `
    .ant-table {
      background: transparent !important;
    }
    .ant-table-thead > tr > th {
      background-color: #f9fafb !important;
      color: #374151 !important;
      border-bottom: 1px solid #e5e7eb !important;
      font-size: 1.125rem !important; /* Increased header font size (text-lg) */
      padding: 24px 24px !important; /* Increased header padding */
    }
    .ant-table-tbody > tr > td {
      background-color: #ffffff !important;
      border-bottom: 1px solid #f3f4f6 !important;
      padding: 24px 24px !important; /* Increased cell padding */
    }
    .ant-table-tbody > tr.ant-table-row:hover > td {
      background: #f9fafb !important;
    }
    .ant-pagination-item, .ant-pagination-prev .ant-pagination-item-link, .ant-pagination-next .ant-pagination-item-link {
      background-color: #ffffff !important;
      border-color: #e5e7eb !important;
    }
    .ant-pagination-item a, .ant-pagination-item-link span {
      color: #4b5563 !important;
    }
    .ant-pagination-item-active {
      background-color: #4f46e5 !important;
      border-color: #4f46e5 !important;
    }
    .ant-pagination-item-active a {
      color: #ffffff !important;
    }
    .ant-empty-description {
      color: #6b7280 !important;
    }
    .ant-spin-dot-item {
      background-color: #4b5563 !important;
    }
  `;

  return (
    // MODIFIED: Increased vertical padding
    <div className="min-h-screen bg-gray-100 text-gray-800 py-16 flex flex-col items-center px-4">
      <style>{antdTableStyles}</style>

      {/* MODIFIED: Increased max-width, padding, and spacing */}
      <div
        className="
          flex flex-col sm:flex-row items-center p-10 space-y-8 
          sm:space-y-0 sm:space-x-8 max-w-6xl mx-auto w-full
          bg-white/70 backdrop-blur-lg border border-gray-200 
          rounded-3xl shadow-xl"
      >
        {/* MODIFIED: Increased font size */}
        <h1 className="text-3xl font-bold text-gray-900 mb-0 sm:mr-auto">
          Manage Categories
        </h1>

        <div className="flex w-full sm:w-auto space-x-4">
          {/* MODIFIED: Increased font size, padding, and border radius */}
          <input
            type="text"
            placeholder="Enter new category"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            className="
              block w-full flex-grow px-6 py-4 text-xl text-gray-900 
              placeholder-gray-400 bg-white border border-gray-300 
              rounded-xl appearance-none focus:outline-none focus:ring-2 
              focus:ring-indigo-500 transition duration-200 ease-in-out"
          />
          {/* MODIFIED: Increased font size, padding, and border radius */}
          <button
            className="
              bg-gray-800 text-white font-semibold text-xl
              hover:bg-gray-900 focus:ring-gray-500
              inline-flex items-center justify-center px-10 py-4 
              border border-transparent rounded-xl shadow-lg 
              focus:outline-none focus:ring-4 focus:ring-offset-2 
              focus:ring-offset-gray-100 active:scale-95 transition 
              duration-300 ease-in-out whitespace-nowrap"
            onClick={handleAddCategory}
            disabled={loading}
          >
            {loading ? "Adding..." : "Add"}
          </button>
        </div>
      </div>

      {/* MODIFIED: Increased margin-top, max-width, and border radius */}
      <div className="mt-10 w-full max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <Table
          columns={tableColumns}
          dataSource={categories}
          loading={loading}
          pagination={{ pageSize: 5 }}
          scroll={{ x: "max-content" }}
        />
      </div>
    </div>
  );
};

export default Category;
