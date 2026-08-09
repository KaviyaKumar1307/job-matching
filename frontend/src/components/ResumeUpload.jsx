import React, { useState } from "react";
import axios from "axios";
import {
  Upload,
  FileText,
  Loader2
} from "lucide-react";


const ResumeUpload = ({ onAnalysisComplete }) => {

  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");


  const handleFileChange = (event) => {

    const selectedFile =
      event.target.files[0];

    if (!selectedFile) return;


    if (
      selectedFile.type !==
      "application/pdf"
    ) {

      setError(
        "Please upload a PDF file."
      );

      return;

    }


    setFile(selectedFile);

    setError("");

  };


  const handleAnalyze = async () => {

    if (!file) {

      setError(
        "Please select your resume first."
      );

      return;

    }


    try {

      setLoading(true);

      setError("");


      const formData =
        new FormData();

      formData.append(
        "resume",
        file
      );


      const response =
        await axios.post(

          "http://localhost:5000/api/resume/analyze",

          formData,

          {
            headers: {
              "Content-Type":
                "multipart/form-data"
            }
          }

        );


      console.log(
        "AI Result:",
        response.data
      );


      if (
        response.data.success
      ) {

        onAnalysisComplete(
          response.data.data
        );

      }


    } catch (error) {

      console.error(error);

      setError(
        "Resume analysis failed. Make sure the backend and ML service are running."
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="bg-white border border-slate-200 rounded-2xl p-6">

      <div className="flex items-center gap-3 mb-5">

        <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">

          <FileText
            size={20}
            className="text-indigo-600"
          />

        </div>

        <div>

          <h3 className="font-semibold text-slate-800">
            Resume Intelligence
          </h3>

          <p className="text-sm text-slate-400">
            Upload your resume for AI analysis
          </p>

        </div>

      </div>


      <label className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-300 transition">

        <Upload
          size={30}
          className="text-indigo-500 mb-3"
        />

        {file ? (

          <>

            <p className="font-medium text-slate-700">
              {file.name}
            </p>

            <p className="text-xs text-slate-400 mt-1">
              PDF selected
            </p>

          </>

        ) : (

          <>

            <p className="font-medium text-slate-700">
              Upload your resume
            </p>

            <p className="text-xs text-slate-400 mt-1">
              PDF files only
            </p>

          </>

        )}


        <input
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={handleFileChange}
        />

      </label>


      {error && (

        <p className="text-sm text-red-500 mt-3">
          {error}
        </p>

      )}


      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full mt-5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2"
      >

        {loading ? (

          <>
            <Loader2
              size={18}
              className="animate-spin"
            />

            Analyzing Resume...

          </>

        ) : (

          "Analyze Resume"

        )}

      </button>

    </div>

  );
};


export default ResumeUpload;
