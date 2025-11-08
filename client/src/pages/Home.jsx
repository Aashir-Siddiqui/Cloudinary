import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Cloud, HardDrive, Upload, FileUp, Files, Loader2 } from "lucide-react";
import { apiClient } from "../utils/api-client";
import {
  SINGLE_LOCAL_ALL,
  SINGLE_CLOUD_ALL,
  MULTIPLE_LOCAL_ALL,
  MULTIPLE_CLOUD_ALL,
} from "../utils/constant";

function Home() {
  const navigate = useNavigate();
  const [fileCounts, setFileCounts] = useState({
    singleLocal: null,
    singleCloud: null,
    multipleLocal: null,
    multipleCloud: null,
  });
  const [loadingCounts, setLoadingCounts] = useState(true);

  const fetchFileCounts = async () => {
    setLoadingCounts(true);
    try {
      const [
        singleLocalRes,
        singleCloudRes,
        multipleLocalRes,
        multipleCloudRes,
      ] = await Promise.all([
        apiClient.get(SINGLE_LOCAL_ALL),
        apiClient.get(SINGLE_CLOUD_ALL),
        apiClient.get(MULTIPLE_LOCAL_ALL),
        apiClient.get(MULTIPLE_CLOUD_ALL),
      ]);

      const getCount = (response) => {
        const data = response.data;
        if (Array.isArray(data)) {
          return data.length;
        } else if (
          typeof data === "object" &&
          data !== null &&
          Object.keys(data).length > 0
        ) {
          return Object.values(data).length;
        }
        return 0;
      };

      const getMultipleCount = (response) => {
        const data = response.data;
        if (Array.isArray(data)) {
          return data.reduce(
            (total, collection) => total + (collection.files?.length || 0),
            0
          );
        }
        return 0;
      };

      setFileCounts({
        singleLocal: getCount(singleLocalRes),
        singleCloud: getCount(singleCloudRes),
        multipleLocal: getMultipleCount(multipleLocalRes),
        multipleCloud: getMultipleCount(multipleCloudRes),
      });
    } catch (error) {
      console.error("Error fetching file counts:", error);
      setFileCounts({
        singleLocal: 0,
        singleCloud: 0,
        multipleLocal: 0,
        multipleCloud: 0,
      });
    } finally {
      setLoadingCounts(false);
    }
  };

  useEffect(() => {
    fetchFileCounts();
  }, []);

  const uploadOptions = [
    {
      title: "Single File - Local",
      description: "Upload a single file to local storage",
      path: "/local/single",
      icon: <HardDrive className="w-8 h-8" />,
      color: "from-blue-500 to-blue-600",
      hoverColor: "hover:from-blue-600 hover:to-blue-700",
      countKey: "singleLocal",
      badgeColor: "bg-blue-600",
    },
    {
      title: "Single File - Cloud",
      description: "Upload a single file to Cloudinary",
      path: "/cloud/single",
      icon: <Cloud className="w-8 h-8" />,
      color: "from-purple-500 to-purple-600",
      hoverColor: "hover:from-purple-600 hover:to-purple-700",
      countKey: "singleCloud",
      badgeColor: "bg-purple-600",
    },
    {
      title: "Multiple Files - Local",
      description: "Upload multiple files to local storage",
      path: "/local/multiple",
      icon: <Files className="w-8 h-8" />,
      color: "from-green-500 to-green-600",
      hoverColor: "hover:from-green-600 hover:to-green-700",
      countKey: "multipleLocal",
      badgeColor: "bg-green-600",
    },
    {
      title: "Multiple Files - Cloud",
      description: "Upload multiple files to Cloudinary",
      path: "/cloud/multiple",
      icon: <FileUp className="w-8 h-8" />,
      color: "from-orange-500 to-orange-600",
      hoverColor: "hover:from-orange-600 hover:to-orange-700",
      countKey: "multipleCloud",
      badgeColor: "bg-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Upload className="w-16 h-16 text-blue-400" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            File Upload System
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Choose your upload method - Store files locally or upload to
            Cloudinary cloud storage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {uploadOptions.map((option, index) => (
            <div
              key={index}
              onClick={() => navigate(option.path)}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:border-slate-600 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <div
                  className={`absolute top-4 right-4 text-white text-sm font-bold px-3 py-1 rounded-full ${option.badgeColor} flex items-center justify-center min-w-[32px] min-h-[32px]`}
                >
                  {loadingCounts ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <span className="text-lg">
                      {fileCounts[option.countKey] !== null
                        ? fileCounts[option.countKey]
                        : "0"}
                    </span>
                  )}
                </div>

                <div
                  className={`absolute inset-0 bg-gradient-to-br ${option.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                >
                  {" "}
                </div>

                <div className="relative p-8">
                  <div
                    className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${option.color} ${option.hoverColor} text-white mb-4 transition-all duration-300 group-hover:scale-110`}
                  >
                    {option.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {option.title}
                  </h3>

                  <p className="text-slate-400 mb-4">{option.description}</p>

                  <div className="flex items-center text-blue-400 group-hover:text-blue-300">
                    <span className="text-sm font-semibold mr-2">
                      Get Started
                    </span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-2 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                </div>

                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${option.color} opacity-10 blur-3xl`}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700 p-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
              Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-white font-semibold">Local Storage</p>
                  <p className="text-slate-400 text-sm">
                    Fast uploads directly to your server
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-white font-semibold">Cloud Storage</p>
                  <p className="text-slate-400 text-sm">
                    Scalable storage with Cloudinary
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-white font-semibold">Single Upload</p>
                  <p className="text-slate-400 text-sm">
                    Perfect for profile pictures and documents
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-white font-semibold">Batch Upload</p>
                  <p className="text-slate-400 text-sm">
                    Upload multiple files at once
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
