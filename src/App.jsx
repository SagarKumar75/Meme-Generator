import { MemeGenerator } from "./components/MemeGenerator";
export const App = () => {
  return (
    <div className="min-h-screen bg-gray-700 text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">Meme Generator</h1>
      <MemeGenerator />
    </div>
  );
};
