import React from "react";

const ResumeViewer = () => {
  return (
    <div className="w-[300px] md:w-[600px] lg:w-[800px] mx-auto">
      <iframe
        src="/Resumeee.pdf#toolbar=0&navpanes=0&scrollbar=0"
        title="Resume"
        className="w-full h-[1000px] rounded-lg border"
      />
    </div>
  );
};

export default ResumeViewer;
