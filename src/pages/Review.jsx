import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const Review = () => {

  const editor = useEditor({
    extensions: [StarterKit ]
  });

  return (
    <div>
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center border border-gray-600">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Editor</h2>
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-4">
        <EditorContent editor={editor} className="prose max-w-none"/>
      </div>
    </div>
  </div>
  )
};

export default Review;