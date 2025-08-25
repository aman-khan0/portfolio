import React from "react";
import { FileText } from "lucide-react";
import ResumeDownload from "./resumedownload";
import ResumeViewer from "./ResumeViewer"; // correct relative path

const Resume = () => {
  return (
    <div>
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20 lg:h-[140px] flex">
        <div className="w-full lg:w-[1240px] md:w-[600px] mx-auto flex flex-col lg:flex-row items-center justify-between h-full px-6 py-4 lg:py-0 md:flex-row">
          {/* Left: Icon + Name */}
          <div className="flex items-center gap-4 mb-4 lg:mb-0">
            {/* Document Icon in Circle */}
            <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <FileText className="text-white" size={28} />
            </div>

            {/* Name + Role */}
            <div>
              <h1 className="text-2xl font-bold text-white">Aman Khan</h1>
              <p className="text-gray-300">Full-Stack Developer</p>
            </div>
          </div>

          {/* Download button */}
          <div>
            <ResumeDownload />
          </div>
        </div>
      </div>

      {/* Resume Viewer */}
     <div  >
  <ResumeViewer />
</div>
    </div>
  );
};

export default Resume;
