import React, { useEffect, useState } from "react";
import { apiClient } from "../utils/api-client";
import { SINGLE_CLOUD_ALL, SINGLE_CLOUD_POST } from "../utils/constant";
import {
  Loader2,
  File,
  Trash2,
  Upload,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import { useNavigate } from "react-router";

function SingleCloud() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  const fetchAllFiles = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get(SINGLE_CLOUD_ALL);
      // console.log("API Response:", response.data);

      if (Array.isArray(response.data)) {
        setData(response.data);
      } else if (response.data && typeof response.data === "object") {
        setData(Object.values(response.data));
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
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("file", file);

      const response = await apiClient.post(SINGLE_CLOUD_POST, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(response.data.message);
      setFile(null);
      fetchAllFiles();
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload file");
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    fetchAllFiles();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/")}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-white">
                Single File - Cloud Storage
              </h1>
              <p className="text-slate-400 mt-1">
                Upload and manage files stored locally
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-8 mb-8">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <Upload className="w-5 h-5 mr-2 text-purple-400" />
            Upload New File
          </h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <label className="flex-1 cursor-pointer">
                <div className="border-2 border-dashed border-slate-600 hover:border-purple-500 rounded-xl p-8 text-center transition-colors">
                  {file ? (
                    <div className="flex items-center justify-center space-x-3">
                      <File className="w-6 h-6 text-purple-400" />
                      <span className="text-white font-medium">
                        {file.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => setFile(null)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-slate-400">Click to select a file</p>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="hidden"
                />
              </label>
              <button
                onClick={handleFileUpload}
                disabled={!file || uploading}
                className="px-8 py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors flex items-center space-x-2"
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    <span>Upload</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-8">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center">
            <File className="w-5 h-5 mr-2 text-green-400" />
            Uploaded Files ({data.length})
          </h2>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
            </div>
          ) : data.length === 0 ? (
            <div className="text-center py-12">
              <File className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">No files uploaded yet</p>
              <p className="text-slate-500 text-sm mt-2">
                Upload your first file to get started
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.map((item, index) => (
                <div
                  key={item._id}
                  className="bg-slate-700/50 rounded-xl p-4 hover:bg-slate-700 transition-colors border border-slate-600 hover:border-slate-500"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-purple-500/20 rounded-lg">
                        <File className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          File #{index + 1}
                        </p>
                        <p className="text-slate-400 text-xs mt-1">
                          {item.file.url?.split("/").pop()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <a
                      href={item.file?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Preview</span>
                    </a>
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

export default SingleCloud;
