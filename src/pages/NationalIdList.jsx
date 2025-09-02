// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../api";

// const NationalIdList = () => {
//   const [ids, setIds] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [lastPage, setLastPage] = useState(1);
//   const [selectedId, setSelectedId] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   const fetchIds = async () => {
//     try {
//       const res = await api.get("/national-ids", { params: { search, page } });
//       setIds(res.data.data);
//       setLastPage(res.data.last_page);
//     } catch (error) {
//       console.error("Error fetching IDs:", error);
//     }
//   };

//   const fetchSingleId = async (id) => {
//     try {
//       const res = await api.get(`/national-ids/${id}`);
//       setSelectedId(res.data);
//       setShowModal(true);
//     } catch (error) {
//       console.error("Error fetching ID details:", error);
//     }
//   };

//   const deleteId = async (id) => {
//     if (confirm("Are you sure?")) {
//       await api.delete(`/national-ids/${id}`);
//       fetchIds();
//     }
//   };

  
//   const printImage = () => {
//     if (selectedId?.image_path) {
//       const printWindow = window.open("", "_blank");
//       const imageUrl = `http://127.0.0.1:8000/storage/${selectedId.image_path}`;

//       printWindow.document.write(`
//         <html>
//           <head>
            
//             <style>
//               body {
//                 margin: 0;
//                 padding: 20px;
//                 text-align: center;
//                 font-family: Arial, sans-serif;
//               }
//               img {
//                 max-width: 100%;
//                 height: auto;
//                 display: block;
//                 margin: 0 auto;
//               }
//               .info {
//                 margin: 20px 0;
//                 font-size: 16px;
//               }
//               @media print {
//                 body { padding: 10px; }
//                 img {
//                   max-width: 100% !important;
//                   page-break-inside: avoid;
//                 }
//               }
//             </style>
//           </head>
//           <body>
//             <img src="${imageUrl}" alt="National ID Image" id="printImage" />
//             <script>
//               window.onload = function() {
//                 const img = document.getElementById('printImage');
//                 if (img.complete) {
//                   setTimeout(() => {
//                     window.print();
//                     window.close();
//                   }, 500);
//                 } else {
//                   img.onload = function() {
//                     setTimeout(() => {
//                       window.print();
//                       window.close();
//                     }, 500);
//                   };
//                   img.onerror = function() {
//                     alert('Image failed to load');
//                     window.close();
//                   };
//                 }
//               };
//             </script>
//           </body>
//         </html>
//       `);

//       printWindow.document.close();
//     }
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setSelectedId(null);
//   };

//   useEffect(() => {
//     fetchIds();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [search, page]);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">National IDs</h1>

//       <input
//         type="text"
//         placeholder="Search..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="border p-2 rounded mb-4 w-full"
//       />

//       <table className="table-auto w-full border">
//         <thead>
//           <tr className="bg-gray-100">
//             <th className="border p-2">Name</th>
//             <th className="border p-2">Phone</th>
//             <th className="border p-2">Address</th>
//             <th className="border p-2">Image</th>
//             <th className="border p-2">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {ids.map((id) => (
//             <tr key={id.id}>
//               <td className="border p-2">{id.full_name}</td>
//               <td className="border p-2">{id.phone}</td>
//               <td className="border p-2">{id.address}</td>
//               <td className="border p-2">
//                 {id.image_path && (
//                   <img
//                     src={`http://127.0.0.1:8000/storage/${id.image_path}`}
//                     alt="ID"
//                     className="w-20 rounded"
//                   />
//                 )}
//               </td>
//               <td className="border p-2 space-x-2">
//                 <button
//                   onClick={() => fetchSingleId(id.id)}
//                   className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
//                 >
//                   Show
//                 </button>
//                 <button
//                   onClick={() => deleteId(id.id)}
//                   className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//                 >
//                   Delete
//                 </button>
//                 <Link
//                   to={`/edit/${id.id}`}
//                   className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 inline-block"
//                 >
//                   Edit
//                 </Link>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div className="mt-4 space-x-2">
//         {Array.from({ length: lastPage }, (_, i) => i + 1).map((p) => (
//           <button
//             key={p}
//             onClick={() => setPage(p)}
//             className={`px-3 py-1 rounded ${
//               p === page
//                 ? "bg-blue-500 text-white"
//                 : "bg-gray-200 hover:bg-gray-300"
//             }`}
//           >
//             {p}
//           </button>
//         ))}
//       </div>

//       <Link
//         to="/add"
//         className="bg-green-500 text-white px-4 py-2 rounded mt-4 inline-block hover:bg-green-600"
//       >
//         Add New
//       </Link>

//       {/* Modal */}
//       {showModal && selectedId && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               {/* <h2 className="text-xl font-bold">National ID Details</h2> */}
//               <button
//                 onClick={closeModal}
//                 className="text-gray-500 hover:text-gray-700 text-2xl"
//               >
//                 ×
//               </button>
//             </div>

//             {/* <div className="mb-4">
//               <p>
//                 <strong>Name:</strong> {selectedId.full_name}
//               </p>
//               <p>
//                 <strong>Phone:</strong> {selectedId.phone}
//               </p>
//               <p>
//                 <strong>Address:</strong> {selectedId.address}
//               </p>
//             </div> */}

//             {selectedId.image_path && (
//               <div className="text-center">
//                 <img
//                   src={`http://127.0.0.1:8000/storage/${selectedId.image_path}`}
//                   alt="National ID"
//                   className="max-w-full h-auto rounded border"
//                 />
//                 <div className="mt-4 space-x-2">
//                   <button
//                     onClick={printImage}
//                     className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//                   >
//                     🖨️ Print
//                   </button>
//                   <button
//                     onClick={closeModal}
//                     className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
//                   >
//                     Close
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default NationalIdList;


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const NationalIdList = () => {
  const [ids, setIds] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const fetchIds = async () => {
    setLoading(true);
    try {
      const res = await api.get("/national-ids", { params: { search, page } });
      setIds(res.data.data);
      setLastPage(res.data.last_page);
    } catch (error) {
      console.error("Error fetching IDs:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSingleId = async (id) => {
    try {
      const res = await api.get(`/national-ids/${id}`);
      setSelectedId(res.data);
      setShowModal(true);
    } catch (error) {
      console.error("Error fetching ID details:", error);
    }
  };

  const deleteId = async (id) => {
    if (confirm("Are you sure you want to delete this National ID record?")) {
      setDeleting(id);
      try {
        await api.delete(`/national-ids/${id}`);
        fetchIds();
      } catch (error) {
        console.error("Error deleting ID:", error);
      } finally {
        setDeleting(null);
      }
    }
  };

  const printImage = () => {
    if (selectedId?.image_path) {
      const printWindow = window.open("", "_blank");
      const imageUrl = `http://127.0.0.1:8000/storage/${selectedId.image_path}`;

      printWindow.document.write(`
        <html>
          <head>
            <title>National ID - ${selectedId.full_name}</title>
            <style>
              body { 
                margin: 0; 
                padding: 20px; 
                text-align: center;
                font-family: 'Arial', sans-serif;
                background: white;
              }
              img { 
                max-width: 100%; 
                height: auto; 
                display: block;
                margin: 0 auto;
                box-shadow: 0 4px 8px rgba(0,0,0,0.1);
              }
              .header {
                margin-bottom: 20px;
                font-size: 18px;
                font-weight: bold;
                color: #1f2937;
              }
              @media print {
                body { padding: 10px; }
                img { 
                  max-width: 100% !important; 
                  page-break-inside: avoid;
                }
                .header { font-size: 16px; }
              }
            </style>
          </head>
          <body>
            <div class="header">National ID Document</div>
            <img src="${imageUrl}" alt="National ID Image" id="printImage" />
            <script>
              window.onload = function() {
                const img = document.getElementById('printImage');
                if (img.complete) {
                  setTimeout(() => {
                    window.print();
                    window.close();
                  }, 500);
                } else {
                  img.onload = function() {
                    setTimeout(() => {
                      window.print();
                      window.close();
                    }, 500);
                  };
                  img.onerror = function() {
                    alert('Image failed to load');
                    window.close();
                  };
                }
              };
            </script>
          </body>
        </html>
      `);

      printWindow.document.close();
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  useEffect(() => {
    fetchIds();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, page]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                  </svg>
                </div>
                National ID Management System
              </h1>
              <p className="text-gray-600 mt-1">Manage and organize national identification documents</p>
            </div>
            <Link
              to="/add"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add New ID
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by name, phone, or address..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 text-gray-900 placeholder-gray-500"
              />
            </div>
            {search && (
              <button
                onClick={() => setSearch("")}
                className="px-4 py-3 text-gray-500 hover:text-gray-700 transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <span className="ml-3 text-gray-600">Loading records...</span>
            </div>
          ) : ids.length === 0 ? (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No records found</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by adding a new National ID record.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Personal Information
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Address
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Document
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {ids.map((id) => (
                    <tr key={id.id} className="hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{id.full_name}</div>
                        <div className="text-sm text-gray-500">ID: {id.id}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 flex items-center gap-1">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          {id.phone}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 max-w-xs truncate" title={id.address}>
                          {id.address}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {id.image_path ? (
                          <div className="flex items-center">
                            <img
                              src={`http://127.0.0.1:8000/storage/${id.image_path}`}
                              alt="ID"
                              className="w-16 h-12 rounded-lg shadow-sm border border-gray-200 object-cover hover:scale-105 transition-transform duration-200 cursor-pointer"
                              onClick={() => fetchSingleId(id.id)}
                            />
                            <span className="ml-2 text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                              Available
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-red-600 bg-red-100 px-2 py-1 rounded-full">
                            No Image
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <button
                            onClick={() => fetchSingleId(id.id)}
                            className="bg-green-100 hover:bg-green-200 text-green-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-1"
                            title="View Details"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            View
                          </button>
                          <Link
                            to={`/edit/${id.id}`}
                            className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-1"
                            title="Edit Record"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Edit
                          </Link>
                          <button
                            onClick={() => deleteId(id.id)}
                            disabled={deleting === id.id}
                            className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-1 disabled:opacity-50"
                            title="Delete Record"
                          >
                            {deleting === id.id ? (
                              <div className="w-4 h-4 animate-spin rounded-full border-2 border-red-600 border-t-transparent"></div>
                            ) : (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            )}
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        {lastPage > 1 && (
          <div className="bg-white px-4 py-3 border-t border-gray-200 rounded-b-xl sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 flex justify-between sm:hidden">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage(Math.min(lastPage, page + 1))}
                  disabled={page === lastPage}
                  className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-center">
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                  {Array.from({ length: Math.min(lastPage, 10) }, (_, i) => {
                    const pageNum = i + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium transition-colors duration-200 ${
                          pageNum === page
                            ? "z-10 bg-blue-50 border-blue-500 text-blue-600"
                            : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                        } ${pageNum === 1 ? "rounded-l-md" : ""} ${
                          pageNum === Math.min(lastPage, 10) ? "rounded-r-md" : ""
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  {lastPage > 10 && (
                    <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                      ...
                    </span>
                  )}
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Modal */}
      {showModal && selectedId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
                National ID Document Preview
              </h2>
              <button
                onClick={closeModal}
                className="text-white hover:text-gray-200 transition-colors duration-200 p-1 rounded-full hover:bg-white hover:bg-opacity-20"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              {selectedId.image_path ? (
                <div className="text-center space-y-6">
                  <div className="relative inline-block">
                    <img
                      src={`http://127.0.0.1:8000/storage/${selectedId.image_path}`}
                      alt="National ID"
                      className="max-w-full h-auto rounded-lg shadow-lg border border-gray-200"
                    />
                    <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      Official Document
                    </div>
                  </div>
                  
                  {/* Document Info */}
                  <div className="bg-gray-50 rounded-lg p-4 max-w-md mx-auto">
                    <h3 className="font-semibold text-gray-900 mb-2">Document Information</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>Record ID:</span>
                        <span className="font-medium">#{selectedId.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Full Name:</span>
                        <span className="font-medium">{selectedId.full_name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Phone:</span>
                        <span className="font-medium">{selectedId.phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Address:</span>
                        <span className="font-medium text-right ml-4">{selectedId.address}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">No Image Available</h3>
                  <p className="mt-2 text-gray-500">This record doesn't have an associated document image.</p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3 border-t border-gray-200">
              <button
                onClick={closeModal}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-medium"
              >
                Close
              </button>
              {selectedId.image_path && (
                <button
                  onClick={printImage}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200 font-medium flex items-center gap-2 shadow-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print Document
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NationalIdList;