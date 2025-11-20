"use client"
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col h-screen items-center justify-center">
      <h2 className="text-red-500 text-xl mb-4">エラーが発生しました</h2>
      <p className="text-red-700 mb-4">{error.message}</p>
      <button 
        onClick={() => reset()}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          再試行する
        </button>
    </div>
  );
}