import { useState } from "react";
import html2canvas from "html2canvas";

export const MemeGenerator = () => {
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [image, setImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    console.log(file);
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const downloadMeme = async () => {
    const meme = document.getElementById("meme-preview");
    const canvas = await html2canvas(meme);
    const link = document.createElement("a");
    console.log(meme);
    console.log(canvas);
    console.log(link);
    link.download = "meme.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };
  return (
    <div className="flex flex-col items-center space-y-4">
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file-border-0 file:text-sm file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700"
      />

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Top text"
          value={topText}
          onChange={(e) => setTopText(e.target.value)}
          className="px-3 py-2 rounded-lg text-black"
        />
        <input
          type="text"
          placeholder="Bottom text"
          value={bottomText}
          onChange={(e) => setBottomText(e.target.value)}
          className="px-3 py-2 rounded-lg text-black"
        />
      </div>

      {image && (
        <div
          id="meme-preview"
          className="relative inline-block shadow-lg rounded-lg overflow-hidden"
        >
          <img
            src={image}
            alt="uploaded meme"
            className="w-[400px] rounded-lg"
          />
          <div className="absolute top-2 left-1/2 -translate-x-1/2 text-white text-2xl font-extrabold drop-shadow-md">
            {topText}
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white text-2xl font-extrabold drop-shadow-md">
            {bottomText}
          </div>
        </div>
      )}

      {image && (
        <button
          onClick={downloadMeme}
          className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg shadow-md font-semibold"
        >
          Download meme
        </button>
      )}
    </div>
  );
};
