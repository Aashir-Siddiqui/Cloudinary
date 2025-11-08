import React, { useEffect, useState } from "react";
import { apiClient } from "../utils/api-client";
import { MULTIPLE_LOCAL_ALL, MULTIPLE_LOCAL_POST } from "../utils/constant";
import { Loader2, File, Upload, ArrowLeft, X, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router";

function MultipleLocal() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  const fetchAllFiles = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get(MULTIPLE_LOCAL_ALL);
      // console.log("API Response:", response.data);

      if (Array.isArray(response.data)) {
        setData(response.data);
      } else {
        setData([]);
      }
    } catch (error) {
      console.error("Error fetching files:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!files || files.length === 0) {
      alert("Please select files first!");
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();

      Array.from(files).forEach((file) => {
        formData.append("files", file);
      });

      const response = await apiClient.post(MULTIPLE_LOCAL_POST, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(response.data.message);
      setFiles([]);
      fetchAllFiles();
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload files");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      setFiles(Array.from(selectedFiles));
    }
  };

  const removeFile = (indexToRemove) => {
    setFiles(files.filter((_, index) => index !== indexToRemove));
  };

  useEffect(() => {
    fetchAllFiles();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-8 space-x-4">
          <button
            onClick={() => navigate("/")}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">
              Multiple Files - Local Storage
            </h1>
            <p className="text-slate-400 mt-1">Upload multiple files at once</p>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-8 mb-8">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <Upload className="w-5 h-5 mr-2 text-green-400" />
            Upload Multiple Files
          </h2>

          <div className="space-y-4">
            <label className="cursor-pointer block">
              <div className="border-2 border-dashed border-slate-600 hover:border-green-500 rounded-xl p-8 text-center transition-colors">
                {files.length > 0 ? (
                  <div>
                    <File className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-white font-medium">
                      {files.length} file(s) selected
                    </p>
                  </div>
                ) : (
                  <div>
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-400">
                      Click to select multiple files
                    </p>
                  </div>
                )}
              </div>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {files.length > 0 && (
              <div className="bg-slate-700/50 rounded-xl p-4">
                <p className="text-white font-medium mb-3">Selected Files:</p>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-slate-600/50 rounded-lg p-3"
                    >
                      <div className="flex items-center space-x-3 flex-1">
                        <File className="w-4 h-4 text-green-400" />
                        <span className="text-white text-sm">{file.name}</span>
                        <span className="text-slate-400 text-xs">
                          {(file.size / 1024).toFixed(2)} KB
                        </span>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleFileUpload}
              disabled={files.length === 0 || uploading}
              className="w-full px-8 py-4 bg-green-600 hover:bg-green-700 disabled:bg-slate-700 text-white font-semibold rounded-xl flex items-center justify-center space-x-2"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  <span>Upload All ({files.length})</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-8">
          <h2 className="text-xl font-bold text-white mb-6">
            Uploaded Collections ({data.length})
          </h2>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-green-400 animate-spin" />
            </div>
          ) : data.length === 0 ? (
            <div className="text-center py-12">
              <File className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">No files uploaded yet</p>
            </div>
          ) : (
            <div className="space-y-6">
              {data.map((collection, idx) => (
                <div
                  key={collection._id}
                  className="bg-slate-700/50 rounded-xl p-6"
                >
                  <h3 className="text-white font-semibold mb-4">
                    Batch #{idx + 1} - {collection.files?.length || 0} files
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {collection.files?.map((filePath, fileIdx) => (
                      <div
                        key={fileIdx}
                        className="bg-slate-600/50 rounded-lg p-4"
                      >
                        <p className="text-white text-sm mb-2 truncate">
                          {filePath?.split("/").pop()}
                        </p>
                        <a
                          href={`http://localhost:3000/${filePath}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded-lg flex items-center justify-center space-x-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Preview</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MultipleLocal;
