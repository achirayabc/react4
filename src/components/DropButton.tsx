import { useCourseStore } from "../courseStore";

export default function DropButton({ id }: { id: string }) {
  const dropCourse = useCourseStore((s) => s.dropCourse);

  return (
    <button
      onClick={() => dropCourse(id)}
      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 ml-2"
    >
      ถอน
    </button>
  );
}
