const DownloadButton = () => {
  return (
    <a
      href="/amanresume.pdf"
      download="amanresume.pdf"
      className="inline-block    px-6  py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:from-purple-600 hover:to-blue-600 transition"
    >
      Download Resume
    </a>
  );
};

export default DownloadButton;
